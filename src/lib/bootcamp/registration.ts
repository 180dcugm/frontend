import { z } from "zod";

export const registrationTypes = ["individual", "duo", "team"] as const;
export type RegistrationType = (typeof registrationTypes)[number];

export const participantCounts = { individual: 1, duo: 2, team: 6 } as const;
export const registrationLabels = {
  individual: "Register Individually",
  duo: "Register as a Duo (2 People)",
  team: "Register as a Team (6 People) -- Enjoy 20% OFF!",
} as const;

export const registrationPeriod = "5–28 December 2026";
const opensAt = Date.parse("2026-12-05T00:00:00+07:00");
// Allow one extra hour after the published deadline for submissions in progress.
const closesAt = Date.parse("2026-12-29T01:00:00+07:00");

export function registrationStatus(now = Date.now()) {
  if (now < opensAt) return "upcoming";
  return now < closesAt ? "open" : "closed";
}

export const commitmentFeePerPerson = 50_000;
export const commitmentFeeUsdCentsPerPerson = 260;
export const bootcampFeeUsdCents: Record<RegistrationType, number> = {
  individual: 440,
  duo: 840,
  team: 2250,
};
export const maxProofKB = 500;
export const proofFormats = { "image/jpeg": "jpeg", "image/png": "png", "image/webp": "webp" } as const;
export const referralSources = ["Instagram", "LinkedIn", "Friends", "Others"] as const;

export function formatIDR(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const requiredText = (max: number) => z.string().trim().min(1, "This field is required.").max(max);
export const webLink = requiredText(2048).url("Enter a valid URL.").refine(
  (value) => /^https?:\/\//i.test(value) && !/\s/.test(value),
  "Use an HTTP or HTTPS link."
);

export const participantSchema = z.object({
  fullName: requiredText(150),
  email: requiredText(254).email("Enter a valid email address.").toLowerCase(),
  whatsapp: requiredText(32).regex(/^\+?[\d ()-]+$/, "Enter a valid WhatsApp number.").refine(
    (value) => /^\d{7,15}$/.test(value.replace(/\D/g, "")),
    "Enter a valid WhatsApp number."
  ),
  affiliation: requiredText(200),
  academicYear: requiredText(50),
  faculty: requiredText(150),
  major: requiredText(150),
  motivation: requiredText(4000),
  cv: webLink,
});

export const refundSchema = z.object({
  refundBank: requiredText(100),
  refundNumber: requiredText(32).regex(/^\d+$/, "Enter the account number using digits only."),
});

export const registrationSchema = refundSchema.extend({
  regType: z.enum(registrationTypes),
  participants: z.array(participantSchema).min(1).max(6),
  findUs: z.enum(referralSources),
  socialProof: webLink.optional(),
}).superRefine(({ regType, participants }, context) => {
  if (participants.length !== participantCounts[regType]) {
    context.addIssue({ code: "custom", message: `This registration requires ${participantCounts[regType]} participant(s).` });
  }
  const emails = new Set<string>();
  participants.forEach(({ email }, index) => {
    if (emails.has(email)) {
      context.addIssue({ code: "custom", path: ["participants", index, "email"], message: "Each participant must have a different email address." });
    }
    emails.add(email);
  });
});

export type Participant = z.infer<typeof participantSchema>;
export type RegistrationFormValues = Omit<z.input<typeof registrationSchema>, "regType"> & {
  paymentProof: FileList;
};

export function validateField(schema: z.ZodTypeAny, value: unknown) {
  const parsed = schema.safeParse(value);
  return parsed.success || parsed.error.issues[0].message;
}
