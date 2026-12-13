import type { RegistrationType } from "./registration";

export const registrationsTable = "bootcamp_registrations_2026";
export const paymentProofBucket = "bootcamp-payment-proofs-2026";
const posterUrl = "https://180dcugm.com/CS27-CBMainPoster";
const guidebookUrl = "https://180dcugm.com/GuidebookConsultingBootcamp2027";

function configuredFee(value: string | undefined, fallback: number | null = null) {
  if (!value?.trim()) return fallback;

  const fee = Number(value);
  return /^\d+$/.test(value) && Number.isSafeInteger(fee) && fee <= 1_000_000_000
    ? fee
    : null;
}

export function getBootcampConfig() {
  const fees: Record<RegistrationType, number | null> = {
    // Keep the early individual rate until the regular Rp89,000 rate is announced.
    individual: configuredFee(process.env.BOOTCAMP_INDIVIDUAL_FEE_IDR, 79_000),
    duo: configuredFee(process.env.BOOTCAMP_DUO_FEE_IDR, 159_000),
    team: configuredFee(process.env.BOOTCAMP_TEAM_FEE_IDR, 469_000),
  };
  return {
    fees,
    guidebookUrl,
    posterUrl,
  };
}
