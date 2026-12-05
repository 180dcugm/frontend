import { NextResponse } from "next/server";
import { z } from "zod";
import { getBootcampAdmin } from "@/lib/bootcamp/admin";
import { paymentProofBucket, registrationsTable } from "@/lib/bootcamp/config";

const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getBootcampAdmin();
  if (admin.status !== "admin") {
    return new NextResponse("Not authorized.", { status: admin.status === "signed-out" ? 401 : 403, headers });
  }

  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) return new NextResponse("Not found.", { status: 404, headers });

  const { data, error } = await admin.supabase.from(registrationsTable)
    .select("payment_proof_path").eq("id", id).maybeSingle();
  if (error) return new NextResponse("Could not load the payment proof.", { status: 500, headers });
  if (!data) return new NextResponse("Not found.", { status: 404, headers });

  const signed = await admin.supabase.storage.from(paymentProofBucket).createSignedUrl(data.payment_proof_path, 60);
  if (signed.error) return new NextResponse("Could not open the payment proof.", { status: 500, headers });

  return NextResponse.redirect(signed.data.signedUrl, { headers });
}
