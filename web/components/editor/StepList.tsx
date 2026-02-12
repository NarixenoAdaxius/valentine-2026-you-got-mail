"use client";

import type { ExperienceStep } from "@/types/experience";

interface StepListProps {
  steps: ExperienceStep[];
  selectedStepId: string;
  onSelectStep: (id: string) => void;
  onAddDecline: () => void;
  onRemoveStep: (id: string) => void;
}

const stepIcons: Record<string, string> = {
  cover: "\u2709\ufe0f",
  letter: "\ud83d\udcdd",
  question: "\u2753",
  decline: "\ud83d\ude22",
  accepted: "\ud83c\udf89",
  end: "\ud83d\udc4b",
};

const stepLabels: Record<string, string> = {
  cover: "Cover",
  letter: "Letter",
  question: "Question",
  decline: "Decline",
  accepted: "Accepted",
  end: "End",
};

export default function StepList({
  steps,
  selectedStepId,
  onSelectStep,
  onAddDecline,
  onRemoveStep,
}: StepListProps) {
  return (
    <div className="p-3">
      <h2 className="text-xs font-semibold text-gray-500 uppercase mb-3">
        Steps
      </h2>
      <ul className="space-y-1">
        {steps.map((step, idx) => (
          <li key={step.id}>
            <button
              onClick={() => onSelectStep(step.id)}
              className={`
                w-full text-left px-3 py-2 rounded text-sm flex items-center gap-2 transition-colors
                ${
                  selectedStepId === step.id
                    ? "bg-pink-100 text-pink-800 font-medium"
                    : "hover:bg-gray-100 text-gray-700"
                }
              `}
            >
              <span>{stepIcons[step.type] || "\u2b50"}</span>
              <span className="flex-1">
                {stepLabels[step.type] || step.type}
                {step.type === "decline" && (
                  <span className="text-xs text-gray-400 ml-1">
                    #{steps.filter((s, i) => s.type === "decline" && i <= idx).length}
                  </span>
                )}
              </span>
              {step.type === "decline" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveStep(step.id);
                  }}
                  className="text-red-400 hover:text-red-600 text-xs"
                  title="Remove"
                >
                  x
                </button>
              )}
            </button>
          </li>
        ))}
      </ul>

      {/* Add decline button */}
      <button
        onClick={onAddDecline}
        className="w-full mt-3 px-3 py-2 text-sm text-pink-600 border border-dashed border-pink-300 rounded hover:bg-pink-50 transition-colors"
      >
        + Add Decline Slide
      </button>
    </div>
  );
}
