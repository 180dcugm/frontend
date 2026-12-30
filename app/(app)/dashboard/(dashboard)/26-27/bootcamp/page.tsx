import Link from "next/link";
import { redirect } from "next/navigation";
import { Download } from "lucide-react";
import ConfirmRegistrationButton from "@/components/modules/admin/bootcamp-26/ConfirmRegistrationButton";
import { getBootcampAdmin, typeLabels, type BootcampRegistration } from "@/lib/bootcamp/admin";
import { confirmationLeaseMs, isBootcampMailConfigured } from "@/lib/bootcamp/confirmation-email";
import { registrationsTable } from "@/lib/bootcamp/config";
import { formatIDR, webLink } from "@/lib/bootcamp/registration";

export const dynamic = "force-dynamic";

const dashboardPath = "/dashboard/26-27/bootcamp";
const pageSize = 25;
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

function RecordLink({ url, children }: { url: string | null; children: React.ReactNode }) {
  const result = webLink.safeParse(url);
  if (!result.success) return null;
  return <a href={result.data} target="_blank" rel="noopener noreferrer" className="text-green-300 underline">{children}</a>;
}

export default async function BootcampAdminPage({ searchParams }: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const admin = await getBootcampAdmin();
  if (admin.status === "signed-out") redirect("/dashboard/login");
  if (admin.status === "forbidden") redirect("/dashboard/login?error=unauthorized");

  const rawPage = (await searchParams).page;
  const page = typeof rawPage === "string" && /^[1-9]\d{0,5}$/.test(rawPage) ? Number(rawPage) : 1;
  const offset = (page - 1) * pageSize;
  const { data, error, count } = await admin.supabase.from(registrationsTable)
    // Keep existing registrations visible even before the confirmation columns are added.
    .select("*", { count: "exact" })
    .order("submitted_at", { ascending: false })
    .order("id", { ascending: false })
    .range(offset, offset + pageSize - 1)
    .returns<BootcampRegistration[]>();

  if (error) console.error("Bootcamp dashboard query failed:", error.code);
  const total = count ?? 0;
  const lastPage = Math.max(1, Math.ceil(total / pageSize));
  if (!error && page > lastPage) redirect(`${dashboardPath}?page=${lastPage}`);
  const mailConfigured = isBootcampMailConfigured();
  const activeAfter = Date.now() - confirmationLeaseMs;

  return (
    <main className="min-h-screen bg-neutral-950 px-5 pt-28 pb-16 text-white sm:px-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/dashboard" className="text-sm text-green-300 underline">Back to Dashboard</Link>
        <h1 className="font-avenir-black mt-5 mb-2 text-3xl sm:text-4xl">Consulting Bootcamp 2026–27</h1>
        {error ? (
          <p role="alert" className="mt-6 rounded-lg border border-red-300/40 bg-red-950/40 p-4">
            Registrations couldn’t be loaded. Check that the Bootcamp Supabase migration has been applied.
          </p>
        ) : (
          <>
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <p className="text-gray-300">{total} {total === 1 ? "registration" : "registrations"}</p>
              {total > 0 && (
                <div role="group" aria-label="Export all pages" className="flex flex-wrap items-center gap-4 text-sm">
                  <a
                    href="/api/bootcamp/2026/export?format=xlsx"
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-green-300 px-4 py-2 font-semibold text-neutral-950 hover:bg-green-200"
                  >
                    <Download size={16} aria-hidden="true" /> Export all (Excel · 2 tabs)
                  </a>
                  <a href="/api/bootcamp/2026/export?format=registrations" download className="text-green-300 underline">
                    Registrations CSV
                  </a>
                  <a href="/api/bootcamp/2026/export?format=participants" download className="text-green-300 underline">
                    Participants CSV
                  </a>
                </div>
              )}
            </div>
            {total === 0 && <p className="rounded-lg border border-white/20 p-6 text-gray-300">No registrations yet.</p>}
            <div className="space-y-3">
              {data?.map((record) => (
                <details key={record.id} className="rounded-lg border border-white/20 bg-neutral-900">
                  <summary className="cursor-pointer px-5 py-4">
                    <span className="font-semibold">{record.participants[0]?.fullName ?? "Unnamed participant"}</span>
                    <span className="ml-3 text-sm text-gray-300">
                      {typeLabels[record.registration_type]} · {dateFormat.format(new Date(record.submitted_at))} WIB
                    </span>
                    {record.confirmed_at && <span className="ml-3 text-sm font-semibold text-green-300">Confirmed</span>}
                  </summary>
                  <div className="border-t border-white/10 p-5">
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                      <div><dt className="text-gray-400">Expected payment</dt><dd>{formatIDR(record.expected_payment_idr)}</dd></div>
                      <div><dt className="text-gray-400">Refund account</dt><dd>{record.refund_bank} · {record.refund_account_number}</dd></div>
                      <div><dt className="text-gray-400">Referral source</dt><dd>{record.referral_source}</dd></div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm">
                      <a href={`/api/bootcamp/2026/payment-proof/${record.id}`} target="_blank" rel="noopener noreferrer" className="text-green-300 underline">View payment proof</a>
                      <RecordLink url={record.social_proof_url}>View social media proof</RecordLink>
                    </div>
                    <div className="mt-5 grid gap-3 md:grid-cols-2">
                      {record.participants.map((participant, index) => (
                        <section key={index} className="min-w-0 rounded-lg border border-white/10 p-4 text-sm break-words">
                          <h2 className="mb-2 font-semibold">{index + 1}. {participant.fullName}</h2>
                          <dl className="space-y-1 text-gray-300">
                            <div><dt className="inline font-semibold">Email: </dt><dd className="inline">{participant.email}</dd></div>
                            <div><dt className="inline font-semibold">WhatsApp: </dt><dd className="inline">{participant.whatsapp}</dd></div>
                            <div><dt className="inline font-semibold">Affiliation: </dt><dd className="inline">{participant.affiliation}</dd></div>
                            <div><dt className="inline font-semibold">Academic / graduation year: </dt><dd className="inline">{participant.academicYear}</dd></div>
                            <div><dt className="inline font-semibold">Faculty: </dt><dd className="inline">{participant.faculty}</dd></div>
                            <div><dt className="inline font-semibold">Major: </dt><dd className="inline">{participant.major}</dd></div>
                            <div><dt className="font-semibold">Motivation</dt><dd className="whitespace-pre-wrap">{participant.motivation}</dd></div>
                          </dl>
                          <p className="mt-3"><RecordLink url={participant.cv}>View CV</RecordLink></p>
                        </section>
                      ))}
                    </div>
                    <ConfirmRegistrationButton
                      id={record.id}
                      confirmed={Boolean(record.confirmed_at)}
                      inProgress={Boolean(record.confirmation_started_at && Date.parse(record.confirmation_started_at) > activeAfter)}
                      disabledReason={record.confirmation_sent_emails === undefined
                        ? "Apply the Bootcamp confirmation migration to enable this button."
                        : !mailConfigured ? "Set up the Bootcamp email sender to enable this button." : null}
                      sentCount={record.confirmation_sent_emails?.length ?? 0}
                      recipientCount={record.participants.length}
                    />
                  </div>
                </details>
              ))}
            </div>
            {lastPage > 1 && (
              <nav aria-label="Registration pages" className="mt-6 flex items-center gap-5 text-sm">
                {page > 1 && <Link href={`${dashboardPath}?page=${page - 1}`} className="text-green-300 underline">Previous</Link>}
                <span>Page {page} of {lastPage}</span>
                {page < lastPage && <Link href={`${dashboardPath}?page=${page + 1}`} className="text-green-300 underline">Next</Link>}
              </nav>
            )}
          </>
        )}
      </div>
    </main>
  );
}
