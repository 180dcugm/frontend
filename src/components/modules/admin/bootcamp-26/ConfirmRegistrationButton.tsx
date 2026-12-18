"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ConfirmRegistrationButton({
  id,
  confirmed,
  inProgress,
  disabledReason,
  sentCount,
  recipientCount,
}: {
  id: string;
  confirmed: boolean;
  inProgress: boolean;
  disabledReason: string | null;
  sentCount: number;
  recipientCount: number;
}) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const complete = confirmed || result?.ok;

  async function confirm() {
    setSending(true);
    setResult(null);
    try {
      const response = await fetch("/api/bootcamp/2026/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await response.json().catch(() => null);
      setResult({ ok: response.ok, message: data?.message ?? "Could not confirm the registration." });
    } catch {
      setResult({ ok: false, message: "Could not contact the server. Reload the dashboard to check the confirmation status." });
    } finally {
      setSending(false);
      router.refresh();
    }
  }

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-sm">
      {complete ? (
        <span className="font-semibold text-green-300">Confirmed</span>
      ) : (
        <button
          type="button"
          disabled={sending || inProgress || Boolean(disabledReason)}
          onClick={confirm}
          className="rounded-lg bg-green-300 px-4 py-2 font-semibold text-neutral-950 hover:bg-green-200 disabled:opacity-50"
        >
          {sending || inProgress ? "Sending…" : sentCount > 0 ? "Retry confirmation emails" : "Confirm & Send Email"}
        </button>
      )}
      {!complete && sentCount > 0 && <span className="text-gray-300">{sentCount} of {recipientCount} emails sent</span>}
      {!complete && disabledReason && <span className="text-gray-300">{disabledReason}</span>}
      {result && <p role={result.ok ? "status" : "alert"} className={result.ok ? "text-green-300" : "text-red-300"}>{result.message}</p>}
    </div>
  );
}
