import RegistrationForm from "@/components/modules/bootcamp/registration/RegistrationForm";
import Link from "next/link";
import { getBootcampConfig } from "@/lib/bootcamp/config";
import { registrationPeriod, registrationStatus } from "@/lib/bootcamp/registration";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Bootcamp Registration | 180 Degrees Consulting UGM",
};

export default function BootcampRegistrationPage() {
  const status = registrationStatus();
  const { fees, instagramUrl, posterUrl } = getBootcampConfig();

  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-black to-green-300/90 p-4">
      <div className="w-full max-w-4xl py-20">
        <div className="rounded-lg border-0 bg-white p-6 shadow-2xl backdrop-blur-xs">
          {status === "open" ? (
            <RegistrationForm fees={fees} instagramUrl={instagramUrl} posterUrl={posterUrl} />
          ) : (
            <div className="py-8 text-center">
              <h1 className="font-avenir-black text-3xl">{status === "upcoming" ? "Registration Opens Soon" : "Registration Is Closed"}</h1>
              <p className="mt-4 text-gray-600">Consulting Bootcamp registration: {registrationPeriod} (WIB).</p>
              <Link href="/events/bootcamp" className="mt-6 inline-block font-semibold text-green-700 underline">Back to Bootcamp</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
