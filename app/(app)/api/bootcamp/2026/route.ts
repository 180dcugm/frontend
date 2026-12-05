import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { createClient } from "@/integrations/supabase/server";
import { getBootcampConfig, paymentProofBucket, registrationsTable } from "@/lib/bootcamp/config";
import {
  commitmentFeePerPerson,
  maxProofKB,
  participantCounts,
  proofFormats,
  registrationSchema,
  registrationStatus,
} from "@/lib/bootcamp/registration";

export const runtime = "nodejs";

const invalid = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const now = Date.now();
  if (registrationStatus(now) !== "open") return invalid("Bootcamp registration is not open.", 403);
  if (Number(request.headers.get("content-length")) > 1024 * 1024) {
    return invalid("The registration upload is too large.", 413);
  }

  const form = await request.formData().catch(() => null);
  const raw = form?.get("registration");
  if (typeof raw !== "string" || raw.length > 60_000) return invalid("Invalid registration details.");

  let details: unknown;
  try {
    details = JSON.parse(raw);
  } catch {
    return invalid("Invalid registration details.");
  }
  const result = registrationSchema.safeParse(details);
  if (!result.success) {
    const issue = result.error.issues[0];
    const [section, index, field] = issue.path;
    const label = section === "participants" && typeof index === "number" && field
      ? `Participant ${index + 1} (${String(field)}): `
      : "";
    return invalid(`${label}${issue.message}`);
  }

  const { regType, participants, findUs, socialProof, refundBank, refundNumber } = result.data;
  const { fees } = getBootcampConfig();
  const fee = fees[regType];
  if (fee === null) return invalid("Pricing for this registration type hasn’t been confirmed yet.", 409);
  if (!socialProof) return invalid("Social media proof is required.");

  const proof = form?.get("paymentProof");
  if (!proof || typeof proof === "string" || !proof.size) return invalid("Payment proof is required.");
  if (proof.size > maxProofKB * 1024) return invalid(`Payment proof must be ${maxProofKB} KB or smaller.`, 413);
  if (!Object.hasOwn(proofFormats, proof.type)) return invalid("Upload a JPEG, PNG, or WebP image.");

  const format = proofFormats[proof.type as keyof typeof proofFormats];
  const bytes = Buffer.from(await proof.arrayBuffer());
  const image = await sharp(bytes, { limitInputPixels: 24_000_000 }).metadata().catch(() => null);
  if (image?.format !== format || !image.width || !image.height || image.width * image.height > 24_000_000) {
    return invalid("Payment proof must be a valid JPEG, PNG, or WebP image (up to 24 megapixels).");
  }

  try {
    const supabase = createClient();
    const id = randomUUID();
    const proofPath = `${id}.${format === "jpeg" ? "jpg" : format}`;
    const storage = supabase.storage.from(paymentProofBucket);
    const { error: uploadError } = await storage.upload(proofPath, bytes, { contentType: proof.type });
    if (uploadError) {
      console.error("Bootcamp payment proof upload failed:", uploadError.name);
      return invalid("Could not upload your payment proof. Please try again.", 500);
    }

    const { error } = await supabase.from(registrationsTable).insert({
      id,
      registration_type: regType,
      participants,
      referral_source: findUs,
      social_proof_url: socialProof,
      expected_payment_idr: fee + commitmentFeePerPerson * participantCounts[regType],
      payment_proof_path: proofPath,
      refund_bank: refundBank,
      refund_account_number: refundNumber,
    });
    if (error) {
      const { error: cleanupError } = await storage.remove([proofPath]);
      if (cleanupError) console.error("Bootcamp payment proof cleanup failed:", cleanupError.name);
      console.error("Bootcamp registration insert failed:", error.code);
      return invalid("Could not save your registration. Please try again.", 500);
    }

    return NextResponse.json({
      success: true,
      inviteByDate: now < Date.parse("2026-12-19T00:00:00+07:00"),
    }, { status: 201 });
  } catch {
    console.error("Unexpected bootcamp registration failure");
    return invalid("Could not submit your registration. Please try again.", 500);
  }
}
