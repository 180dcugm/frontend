"use client";

import { ChevronRight } from "lucide-react";
import { CONSULTING_QUESTIONS } from "@/config/Eighty";

export function ConsultingWelcome({ onQuestion }: { onQuestion: (question: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center text-center pt-2 pb-1">
        <img
          src="/img/mascot/mascot-waving.webp"
          alt="Eighty Waving"
          className="w-[126px] h-[84px] object-contain pointer-events-none select-none mb-3"
        />
        <h4 className="text-[26px] leading-[0.95] tracking-[-0.02em] text-[#f4f4f4] mb-3">
          <span className="font-avenir-book">Hi, I&apos;m</span>
          <span className="font-avenir-black"> Eighty!</span>
        </h4>
        <p className="font-avenir-book text-[14px] leading-[1.3] tracking-[-0.02em] text-[#f4f4f4] max-w-[330px]">
          This space is being prepared with 180DC UGM&apos;s Knowledge Team guidebook and casebook
          materials, for consulting and BCC preparation.
        </p>
      </div>
      <div>
        <h4 className="font-avenir-heavy mb-3 text-sm text-[#f4f4f4]">
          Where would you like to start?
        </h4>
        <div className="space-y-3">
          {CONSULTING_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onQuestion(question)}
              className="w-full flex items-center justify-between gap-3 text-left font-avenir-regular text-[13px] leading-[1.2] tracking-[-0.02em] bg-transparent border border-[#4d4d4d] text-[#f4f4f4] hover:border-[#77BA47] hover:text-[#77BA47] active:border-[#77BA47] active:text-[#77BA47] rounded-full px-5 py-3.5 transition-colors disabled:opacity-50"
            >
              <span>{question}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
