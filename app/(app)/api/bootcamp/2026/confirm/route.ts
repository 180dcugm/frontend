import { NextResponse } from "next/server";
import { z } from "zod";
import { getBootcampAdmin } from "@/lib/bootcamp/admin";
import { registrationsTable } from "@/lib/bootcamp/config";
import {
  confirmationLeaseMs,
  confirmationRecipientSchema,
  createBootcampMailer,
} from "@/lib/bootcamp/confirmation-email";

export const runtime = "nodejs";
export const maxDuration = 120;

const requestSchema = z.object({ id: z.string().uuid() });
const recipientsSchema = z.array(confirmationRecipientSchema).min(1).max(6);
const response = (message: string, status: number) => NextResponse.json({ message }, { status });

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return response("Expected a JSON request.", 415);
  }

  const admin = await getBootcampAdmin();
  if (admin.status !== "admin") {
    return response("Only Bootcamp admins can confirm registrations.", admin.status === "signed-out" ? 401 : 403);
  }

  const input = requestSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return response("Invalid registration ID.", 400);

  const { id } = input.data;
  const { supabase } = admin;
  const { data: record, error: lookupError } = await supabase.from(registrationsTable)
    .select("participants, confirmed_at, confirmation_started_at").eq("id", id).maybeSingle();
  if (lookupError) return response("Could not read confirmation status. Check the Supabase confirmation migration.", 503);
  if (!record) return response("Registration not found.", 404);
  if (record.confirmed_at) return response("This registration is already confirmed.", 200);

  const recipients = recipientsSchema.safeParse(record.participants);
  if (!recipients.success) return response("The registration contains invalid participant details.", 409);

  const send = createBootcampMailer();
  if (!send) return response("Set up the Bootcamp email sender before confirming a registration.", 503);

  // The conditional update lets only one request send for this registration at a time.
  // Avoid an `or=` filter here: PostgREST rejects it when combined with a returning select.
  const startedAt = new Date().toISOString();
  const activeBefore = new Date(Date.now() - confirmationLeaseMs).toISOString();
  const locked = record.confirmation_started_at
    ? Date.parse(record.confirmation_started_at) >= Date.now() - confirmationLeaseMs
    : false;
  if (locked) return response("Another confirmation is already in progress. Reload the dashboard in a few minutes.", 409);

  const claim = supabase.from(registrationsTable)
    .update({ confirmation_started_at: startedAt }).eq("id", id).is("confirmed_at", null);
  const { data: claimed, error: claimError } = await (record.confirmation_started_at
    ? claim.lt("confirmation_started_at", activeBefore)
    : claim.is("confirmation_started_at", null))
    .select("confirmation_sent_emails").maybeSingle();
  if (claimError) {
    console.error("Bootcamp confirmation claim failed:", claimError.code);
    return response("Could not start confirmation. Please try again.", 503);
  }
  if (!claimed) return response("This registration is already confirmed or another confirmation is in progress.", 409);

  const sent = new Set<string>(claimed.confirmation_sent_emails);

  async function save(values: {
    confirmation_sent_emails?: string[];
    confirmed_at?: string;
    confirmation_started_at?: null;
  }) {
    const { data, error } = await supabase.from(registrationsTable)
      .update(values).eq("id", id).eq("confirmation_started_at", startedAt)
      .select("id").maybeSingle();
    return Boolean(data && !error);
  }

  for (const participant of recipients.data) {
    if (sent.has(participant.email)) continue;
    try {
      await send({ fullName: participant.fullName, email: participant.email });
    } catch {
      console.error("Bootcamp confirmation SMTP send failed");
      continue;
    }

    sent.add(participant.email);
    if (!await save({ confirmation_sent_emails: [...sent] })) {
      // Keep the lease to avoid an immediate resend after an uncertain database write.
      return response("Email was accepted, but delivery status could not be saved. Check the sender’s mail history before retrying.", 503);
    }
  }

  const sentCount = recipients.data.filter(({ email }) => sent.has(email)).length;
  if (sentCount < recipients.data.length) {
    if (!await save({ confirmation_started_at: null })) {
      return response("Could not finish confirmation. Check the sender configuration and reload the dashboard.", 503);
    }
    return response(`${sentCount} of ${recipients.data.length} confirmation emails sent. Check the email sender and retry to send the rest.`, 502);
  }

  if (!await save({ confirmed_at: new Date().toISOString(), confirmation_started_at: null })) {
    return response("Emails were sent, but the registration status could not be saved. Reload the dashboard before retrying.", 503);
  }
  return response(sentCount === 1 ? "Registration confirmed and email sent." : `Registration confirmed and ${sentCount} emails sent.`, 200);
}
