"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/elements/Form/button";
import {
  bootcampFeeUsdCents,
  commitmentFeePerPerson,
  commitmentFeeUsdCentsPerPerson,
  formatIDR,
  maxProofKB,
  participantCounts,
  proofFormats,
  refundSchema,
  validateField,
  type RegistrationFormValues,
  type RegistrationType,
} from "@/lib/bootcamp/registration";
import InputField from "../components/InputField";
import UploadFileField from "../components/UploadFileField";

function formatUSD(cents: number) {
  return `USD ${(cents / 100).toFixed(2)}`;
}

const paypalAddress = {
  "Address Line": "Pulo Gebang Permai Blok H. 13/7",
  City: "Kota Jakarta Timur",
  State: "DKI Jakarta",
  Postcode: "13950",
  Country: "Indonesia",
};

function PaymentNumber({ label, number, email, address }: {
  label: string;
  number: string;
  email?: string;
  address?: Record<string, string>;
}) {
  const [showAddress, setShowAddress] = useState(false);
  const addressId = useId();
  async function copyValue(value: string, description: string) {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${description} copied.`);
    } catch {
      toast.error("Couldn’t copy to the clipboard. Please copy it manually.");
    }
  }

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-gray-200">
      <p className="font-lato-regular text-md text-gray-600">{label}:</p>
      <p className="font-avenir-black select-text text-2xl text-green-300">{number}</p>
      <div className="flex flex-wrap items-center gap-1 sm:gap-2">
        <button
          type="button"
          aria-label={`Copy ${label}`}
          onClick={() => copyValue(number.replaceAll(" ", ""), label)}
          className="rounded-md bg-green-100 px-1.5 py-1 text-xs font-medium text-green-600 transition-colors hover:bg-green-200 hover:text-white sm:px-3"
        >
          {address ? "Copy Number" : "Copy"}
        </button>
        {address && (
          <button
            type="button"
            aria-expanded={showAddress}
            aria-controls={addressId}
            onClick={() => setShowAddress((open) => !open)}
            className="inline-flex items-center gap-1 rounded-md bg-green-100 px-1.5 py-1 text-xs font-medium text-green-600 transition-colors hover:bg-green-200 hover:text-white sm:px-3"
          >
            Address Info
            <ChevronDown aria-hidden="true" size={14} className={showAddress ? "rotate-180" : ""} />
          </button>
        )}
      </div>
      {address && (
        <dl
          id={addressId}
          hidden={!showAddress}
          className="font-lato-regular w-full space-y-2 rounded-md bg-gray-50 p-4 text-sm text-gray-900 select-text"
        >
          {email && (
            <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:items-center">
              <dt className="font-lato-bold text-gray-600">PayPal Email:</dt>
              <dd className="flex flex-wrap items-center gap-2 [overflow-wrap:anywhere]">
                <span>{email}</span>
                <button
                  type="button"
                  onClick={() => copyValue(email, "PayPal email")}
                  className="rounded-md bg-green-100 px-3 py-1 text-xs font-medium text-green-600 transition-colors hover:bg-green-200 hover:text-white"
                >
                  Copy Email
                </button>
              </dd>
            </div>
          )}
          {Object.entries(address).map(([field, value]) => (
            <div key={field} className="grid gap-1 sm:grid-cols-[7rem_1fr]">
              <dt className="font-lato-bold text-gray-600">{field}:</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export default function PaymentStep({ regType, fee, error, onBack }: {
  regType: RegistrationType;
  fee: number | null;
  error: string;
  onBack: () => void;
}) {
  const { register, watch, formState: { errors, isSubmitting } } = useFormContext<RegistrationFormValues>();
  const count = participantCounts[regType];
  const commitment = count * commitmentFeePerPerson;
  const feeUsd = bootcampFeeUsdCents[regType];
  const commitmentUsd = count * commitmentFeeUsdCentsPerPerson;

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="font-avenir-black mb-4 text-center text-2xl">
        Finalize Your Registration &amp; Secure Your Spot
      </h2>
      {fee === null ? (
        <p role="status" className="font-lato-regular mb-8 text-center text-gray-600">
          Pricing for this registration type hasn’t been confirmed. Check back before making a transfer.
        </p>
      ) : (
        <>
          <p className="font-lato-regular mb-8 text-center text-gray-600">
            You are one step away! Please complete your payment to confirm your registration.
          </p>

          <div className="mb-8 rounded-lg bg-gray-50 p-6">
            <h3 className="font-avenir-regular text-lg font-bold text-gray-900">
              Commitment Fee: Your Key to an Active Learning Experience
            </h3>
            <p className="font-lato-regular mt-2 text-sm text-gray-600">
              <strong className="font-lato-bold">
                What is the {formatIDR(commitmentFeePerPerson)} / {formatUSD(commitmentFeeUsdCentsPerPerson)} commitment fee per person for?
              </strong>
              <br />
              This refundable fee is designed to secure your active participation and ensure a dedicated
              learning environment for all attendees. It shows your commitment to fully engaging with
              the bootcamp.
            </p>
            <p className="font-lato-regular mt-2 text-sm text-gray-600">
              <strong className="font-lato-bold">How can I get the full refund?</strong>
              <br />
              1. Attend all scheduled sessions.
              <br />
              2. Complete all required tasks and assignments.
            </p>
            <p className="font-lato-regular mt-2 text-sm text-gray-600">
              <strong className="font-lato-bold">What happens if I miss a session or a task?</strong>
              <br />
              Missing sessions or failing to submit tasks will result in a partial or full forfeiture of
              the commitment fee, according to the specific terms outlined in our policy.
            </p>
          </div>

          <div className="mb-8 rounded-lg border-[2px] border-green-300/50 bg-white p-6">
            <h3 className="font-avenir-regular text-lg font-bold text-gray-700">Total Payment</h3>
            <p className="font-avenir-black mt-2 text-3xl text-black">
              {formatIDR(fee + commitment)} <span className="font-lato-regular text-lg">/</span>{" "}
              <span className="whitespace-nowrap">{formatUSD(feeUsd + commitmentUsd)}</span>
            </p>
            <p className="font-lato-regular mt-1 text-sm text-gray-600">
              Bootcamp Fee: {formatIDR(fee)} / {formatUSD(feeUsd)}
              <br />
              Refundable Commitment Fee: {formatIDR(commitment)} / {formatUSD(commitmentUsd)}
            </p>
            <div className="my-3 h-[2px] w-[90%] bg-gray-700" />

            <h3 className="font-avenir-regular mb-4 text-lg font-bold text-gray-700">
              Pay by Bank Transfer or PayPal
            </h3>
            <div className="flex flex-row items-center justify-start gap-2">
              <p className="font-lato-regular text-md text-gray-600">Bank Name: </p>
              <p className="font-avenir-regular text-md font-bold text-gray-900">Bank CIMB Niaga</p>
            </div>
            <PaymentNumber label="Bank Account Number" number="7092 4433 3300" />
            <PaymentNumber
              label="PayPal Phone Number"
              number="081314583552"
              email="ninyomantridevi051@gmail.com"
              address={paypalAddress}
            />
            <div className="mt-2 flex flex-row items-center justify-start gap-2 border-t border-gray-200">
              <p className="font-lato-regular text-md text-gray-600">Account Holder: </p>
              <p className="font-lato-bold text-base text-gray-900">Ni Nyoman Tri Devi Suci Nirmala</p>
            </div>
            <p className="font-lato-regular mt-4 text-xs text-gray-500 italic">
              <span className="text-red-300">*</span>Make sure to transfer the exact amount and upload
              your payment proof below
            </p>
          </div>

          <UploadFileField<RegistrationFormValues>
            label="Upload Payment Proof"
            name="paymentProof"
            register={register}
            watch={watch}
            error={errors.paymentProof}
            accept={Object.keys(proofFormats).join(",")}
            maxSizeKB={maxProofKB}
            validationRules={{
              required: "Payment proof is required.",
              validate: {
                imageType: (files?: FileList) => !files?.[0] || Object.hasOwn(proofFormats, files[0].type) || "Upload a JPEG, PNG, or WebP image.",
              },
            }}
          />
          <InputField<RegistrationFormValues>
            label="Bank Account (for refund)"
            name="refundBank"
            register={register}
            error={errors.refundBank}
            placeholder="ex: BCA, Mandiri"
            validationRules={{ validate: (value: unknown) => validateField(refundSchema.shape.refundBank, value) }}
          />
          <InputField<RegistrationFormValues>
            label="Bank Account Number (for refund)"
            name="refundNumber"
            register={register}
            error={errors.refundNumber}
            placeholder="ex: 007262709150"
            validationRules={{ validate: (value: unknown) => validateField(refundSchema.shape.refundNumber, value) }}
          />
        </>
      )}
      {error && <p role="alert" className="font-lato-regular mt-4 text-sm text-red-600">{error}</p>}
      <div className="mt-10 flex justify-between gap-2">
        <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>Back</Button>
        {fee !== null && <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit Registration"}</Button>}
      </div>
    </div>
  );
}
