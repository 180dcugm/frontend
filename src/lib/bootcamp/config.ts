import { webLink, type RegistrationType } from "./registration";

export const registrationsTable = "bootcamp_registrations_2026";
export const paymentProofBucket = "bootcamp-payment-proofs-2026";
const previousInstagramUrl = "https://www.instagram.com/180dcugm";
const previousPosterUrl = "https://drive.google.com/drive/folders/1Da6Qxwn7h8NOrtDN1bCY3ejZ7E8Sdztv?usp=sharing";
const previousGuidebookUrl = "https://drive.google.com/drive/folders/1AW7jYbjcmmGORcJJZLi0MePEtwwi6NU8?usp=drive_link";

function configuredFee(value: string | undefined, fallback: number | null = null) {
  if (!value?.trim()) return fallback;

  const fee = Number(value);
  return /^\d+$/.test(value) && Number.isSafeInteger(fee) && fee <= 1_000_000_000
    ? fee
    : null;
}

function configuredLink(value: string | undefined) {
  const result = webLink.safeParse(value);
  return result.success ? result.data : null;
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
    guidebookUrl: configuredLink(process.env.BOOTCAMP_GUIDEBOOK_URL) ?? previousGuidebookUrl,
    instagramUrl: configuredLink(process.env.BOOTCAMP_INSTAGRAM_URL) ?? previousInstagramUrl,
    posterUrl: configuredLink(process.env.BOOTCAMP_POSTER_URL) ?? previousPosterUrl,
  };
}
