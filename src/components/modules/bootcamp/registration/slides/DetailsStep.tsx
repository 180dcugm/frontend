"use client";

import { useFormContext, type FieldPath } from "react-hook-form";
import { Button } from "@/components/elements/Form/button";
import {
  participantSchema,
  referralSources,
  validateField,
  webLink,
  type Participant,
  type RegistrationFormValues,
} from "@/lib/bootcamp/registration";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";

const fields: { name: keyof Participant; label: string; type?: string; placeholder?: string }[] = [
  { name: "fullName", label: "Full Name", placeholder: "ex: John Doe" },
  { name: "email", label: "Email Address", type: "email", placeholder: "ex: john.doe@example.com" },
  { name: "whatsapp", label: "WhatsApp Number", type: "tel", placeholder: "ex: 081234567890" },
  { name: "affiliation", label: "Current Affiliation (University / School / Other)", placeholder: "ex: Universitas Gadjah Mada" },
  { name: "academicYear", label: "Academic Year / Graduation Year", placeholder: "ex: 2027" },
  { name: "faculty", label: "Faculty", placeholder: "ex: Engineering, or N/A" },
  { name: "major", label: "Major", placeholder: "ex: Computer Science, or N/A" },
  { name: "motivation", label: "Motivation Letter", placeholder: "ex: I am passionate about consulting and want to develop my skills..." },
  { name: "cv", label: "CV Link (Google Drive, etc)", type: "url", placeholder: "ex: https://drive.google.com/..." },
];

export default function DetailsStep({ count, posterUrl, onBack, onNext }: {
  count: number;
  posterUrl: string;
  onBack: () => void;
  onNext: () => void;
}) {
  const { register, control, trigger, getValues, setError, formState: { errors } } = useFormContext<RegistrationFormValues>();
  const indices = Array.from({ length: count }, (_, index) => index);

  async function validateDetails() {
    const names: FieldPath<RegistrationFormValues>[] = ["findUs", "socialProof"];
    for (const index of indices) {
      for (const { name } of fields) names.push(`participants.${index}.${name}`);
    }
    if (!await trigger(names, { shouldFocus: true })) return;

    const emails = new Set<string>();
    for (const index of indices) {
      const path = `participants.${index}.email` as const;
      const email = getValues(path).trim().toLowerCase();
      if (emails.has(email)) {
        setError(path, { message: "Each participant must have a different email address." }, { shouldFocus: true });
        return;
      }
      emails.add(email);
    }
    onNext();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-8 text-center text-2xl font-semibold">Participant Details</h2>
      {indices.map((index) => (
        <div key={index} className="mb-2 rounded-lg border border-gray-200 p-6">
          <h3 className="mb-4 text-xl font-semibold">Participant {index + 1}</h3>
          {fields.map(({ name, label, type, placeholder }) => (
            <InputField<RegistrationFormValues>
              key={name}
              label={label}
              name={`participants.${index}.${name}`}
              register={register}
              error={errors.participants?.[index]?.[name]}
              type={type}
              as={name === "motivation" ? "textarea" : "input"}
              placeholder={placeholder}
              validationRules={{ validate: (value: unknown) => validateField(participantSchema.shape[name], value) }}
            />
          ))}
          <p className="font-lato-regular -mt-2 mb-3 text-xs text-gray-500 italic">
            Don&apos;t forget to set your Google Drive access to{" "}
            <span className="font-lato-bold">&quot;Anyone with the link&quot;</span> so we can view it
          </p>
        </div>
      ))}

      <div className="space-y-6 px-6">
        <SelectField<RegistrationFormValues>
          control={control}
          name="findUs"
          label="How did you find us?"
          placeholder="Select an option..."
          options={[...referralSources]}
          validationRules={{ required: "Please select one option." }}
          error={errors.findUs}
        />

        <div className="rounded-lg border border-gray-200 pt-6">
          <h4 className="font-avenir-regular mb-4 text-lg font-bold text-gray-900">Social Media Proof</h4>
          <div className="mb-4 rounded-md border-2 border-green-300/50 bg-gray-50/75 p-4">
            <ol className="font-lato-regular mt-2 ml-4 list-decimal space-y-1 text-sm text-gray-700">
              <li>
                Follow both Instagram accounts:{" "}
                <a href="https://www.instagram.com/180dcugm" target="_blank" rel="noopener noreferrer" className="font-lato-bold text-blue-600 hover:underline">
                  @180dcugm
                </a>{" & "}
                <a href="https://www.instagram.com/180dccaseseries?avpt=eHcyemluZXlrZGFi&utm_source=qr" target="_blank" rel="noopener noreferrer" className="font-lato-bold text-blue-600 hover:underline">
                  @180dccaseseries
                </a>
              </li>
              <li>
                Share{" "}
                <a href={posterUrl} target="_blank" rel="noopener noreferrer" className="font-lato-bold text-blue-600 hover:underline">
                  the bootcamp poster
                </a>{" "}
                on your Instagram story
              </li>
              <li>
                {count > 1
                  ? "Upload each participant's screenshots to their respective folders within the same Google Drive folder, then share the main folder link below."
                  : "Upload your screenshots to one Google Drive folder and share the link below."}
              </li>
            </ol>
          </div>
          <InputField<RegistrationFormValues>
            label="Google Drive Link"
            name="socialProof"
            type="url"
            register={register}
            error={errors.socialProof}
            validationRules={{ validate: (value: unknown) => validateField(webLink, value) }}
            placeholder="https://drive.google.com/..."
          />
          <p className="font-lato-regular -mt-2 text-xs text-gray-500 italic">
            Don&apos;t forget to set your Google Drive access to{" "}
            <span className="font-lato-bold">&quot;Anyone with the link&quot;</span> so we can view it
          </p>
        </div>
      </div>
      <div className="mt-10 flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>Back</Button>
        <Button type="button" onClick={validateDetails}>Next</Button>
      </div>
    </div>
  );
}
