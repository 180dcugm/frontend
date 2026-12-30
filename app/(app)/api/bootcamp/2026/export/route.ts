import { getBootcampAdmin } from "@/lib/bootcamp/admin";
import { registrationsTable } from "@/lib/bootcamp/config";
import { bootcampCsv, bootcampWorkbook, type ExportRegistration } from "@/lib/bootcamp/export";

export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const batchSize = 250;

export async function GET(request: Request) {
  const admin = await getBootcampAdmin();
  if (admin.status !== "admin") {
    return new Response("Not authorized.", {
      status: admin.status === "signed-out" ? 401 : 403,
      headers,
    });
  }

  const format = new URL(request.url).searchParams.get("format") ?? "xlsx";
  if (format !== "xlsx" && format !== "registrations" && format !== "participants") {
    return new Response("Invalid export format.", { status: 400, headers });
  }

  try {
    // Use stable ordering and the actual batch length, even if Supabase caps the page size.
    const records: ExportRegistration[] = [];
    let total: number | undefined;
    do {
      const { data, count, error } = await admin.supabase.from(registrationsTable)
        .select(
          "id,registration_type,participants,submitted_at,referral_source,expected_payment_idr,confirmed_at,confirmation_sent_emails",
          records.length === 0 ? { count: "exact" } : {}
        )
        .order("submitted_at").order("id")
        .range(records.length, Math.min(records.length + batchSize, total ?? batchSize) - 1)
        .returns<ExportRegistration[]>();
      if (error || !data) throw new Error("Registration query failed");
      total ??= count;
      if (total == null || (!data.length && records.length < total)) {
        throw new Error("Incomplete registration export");
      }
      records.push(...data);
    } while (records.length < total);

    const workbook = format === "xlsx";
    const body = workbook ? await bootcampWorkbook(records) : bootcampCsv(records, format);
    const filename = workbook ? "bootcamp-2026-27.xlsx" : `bootcamp-2026-27-${format}.csv`;
    return new Response(body, {
      headers: {
        ...headers,
        "Content-Type": workbook
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch {
    return new Response("Could not export all registrations. Please retry from the dashboard.", {
      status: 500,
      headers,
    });
  }
}
