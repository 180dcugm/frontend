// /modules/registration/components/Stepper.tsx
"use client";

import React from "react";

interface StepperProps {
  activeStep: number;
  steps: string[];
}

export default function Stepper({ activeStep, steps }: StepperProps) {
  return (
    <ol aria-label="Registration progress" className="mx-auto mb-16 hidden w-full max-w-2xl md:flex">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < activeStep;
        const isActive = stepNumber === activeStep;
        const isLastStep = index === steps.length - 1;

        return (
          <li
            key={label}
            aria-current={isActive ? "step" : undefined}
            className={`flex items-center ${!isLastStep ? "flex-1" : "flex-initial"}`}
          >
            <div className="flex flex-col items-center px-2 text-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold ${isActive ? "scale-110" : ""} ${isActive || isCompleted ? "bg-green-300 text-white" : "bg-gray-300 text-gray-600"}`}
              >
                {isCompleted ? "✓" : stepNumber}
              </div>

              <span
                className={`font-avenir-regular mt-2 text-sm font-medium ${isActive || isCompleted ? "text-green-300" : "text-gray-400"}`}
              >
                {label}
              </span>
            </div>

            {!isLastStep && (
              <div aria-hidden="true" className={`ml-2 h-1 flex-1 ${isCompleted ? "bg-green-300" : "bg-gray-300"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
