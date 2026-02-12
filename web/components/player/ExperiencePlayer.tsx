"use client";

import { useState, useCallback, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import type { Experience, ExperienceStep } from "@/types/experience";
import CoverScreen from "./CoverScreen";
import LetterScreen from "./LetterScreen";
import QuestionScreen from "./QuestionScreen";
import DeclineScreen from "./DeclineScreen";
import AcceptedScreen from "./AcceptedScreen";
import EndScreen from "./EndScreen";

interface ExperiencePlayerProps {
  experience: Experience;
}

export default function ExperiencePlayer({
  experience,
}: ExperiencePlayerProps) {
  const { steps } = experience;

  // Find first step (cover) or fall back to index 0
  const firstStepId = useMemo(() => {
    const cover = steps.find((s) => s.type === "cover");
    return cover?.id || steps[0]?.id || "cover";
  }, [steps]);

  const [currentStepId, setCurrentStepId] = useState<string>(firstStepId);
  const [history, setHistory] = useState<string[]>([firstStepId]);
  const [declineCount, setDeclineCount] = useState(0);

  // Get the current step object
  const currentStep = useMemo(
    () => steps.find((s) => s.id === currentStepId) || steps[0],
    [steps, currentStepId]
  );

  // Get all decline steps in order
  const declineSteps = useMemo(
    () => steps.filter((s) => s.type === "decline"),
    [steps]
  );

  // Navigate to a step by id
  const goTo = useCallback(
    (stepId: string) => {
      setCurrentStepId(stepId);
      setHistory((prev) => [...prev, stepId]);
    },
    []
  );

  // Handle "next" button (default navigation)
  const handleNext = useCallback(() => {
    if (!currentStep) return;
    const nextId = currentStep.next.default;
    if (nextId) {
      goTo(nextId);
    }
  }, [currentStep, goTo]);

  // Handle "yes" button
  const handleYes = useCallback(() => {
    if (!currentStep) return;
    const nextId = currentStep.next.onYes;
    if (nextId) {
      goTo(nextId);
    } else {
      // Fall back: find accepted step
      const accepted = steps.find((s) => s.type === "accepted");
      if (accepted) goTo(accepted.id);
    }
  }, [currentStep, steps, goTo]);

  // Handle "no" button
  const handleNo = useCallback(() => {
    if (!currentStep) return;

    const newDeclineCount = declineCount + 1;
    setDeclineCount(newDeclineCount);

    // If current step has explicit onNo, use it
    if (currentStep.next.onNo) {
      goTo(currentStep.next.onNo);
      return;
    }

    // Otherwise, cycle through decline steps
    if (declineSteps.length > 0) {
      const declineIndex = Math.min(
        newDeclineCount - 1,
        declineSteps.length - 1
      );
      goTo(declineSteps[declineIndex].id);
    }
  }, [currentStep, declineCount, declineSteps, goTo]);

  // Restart
  const handleRestart = useCallback(() => {
    setCurrentStepId(firstStepId);
    setHistory([firstStepId]);
    setDeclineCount(0);
  }, [firstStepId]);

  if (!currentStep) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-grid">
        <p className="text-pink-600">No steps configured yet.</p>
      </div>
    );
  }

  // Current decline index for decline screens
  const currentDeclineIndex = declineSteps.findIndex(
    (s) => s.id === currentStepId
  );

  return (
    <AnimatePresence mode="wait">
      {renderStep(
        currentStep,
        currentDeclineIndex,
        declineSteps.length,
        declineCount,
        handleNext,
        handleYes,
        handleNo,
        handleRestart
      )}
    </AnimatePresence>
  );
}

function renderStep(
  step: ExperienceStep,
  declineIndex: number,
  totalDeclines: number,
  declineCount: number,
  onNext: () => void,
  onYes: () => void,
  onNo: () => void,
  onRestart: () => void
) {
  switch (step.type) {
    case "cover":
      return <CoverScreen key={step.id} step={step} onNext={onNext} />;

    case "letter":
      return <LetterScreen key={step.id} step={step} onNext={onNext} />;

    case "question":
      return (
        <QuestionScreen
          key={step.id}
          step={step}
          onYes={onYes}
          onNo={onNo}
          declineCount={declineCount}
        />
      );

    case "decline":
      return (
        <DeclineScreen
          key={`${step.id}-${declineIndex}`}
          step={step}
          declineIndex={declineIndex >= 0 ? declineIndex : 0}
          totalDeclines={totalDeclines}
          onYes={onYes}
          onNo={onNo}
        />
      );

    case "accepted":
      return (
        <AcceptedScreen key={step.id} step={step} onNext={onNext} />
      );

    case "end":
      return (
        <EndScreen key={step.id} step={step} onRestart={onRestart} />
      );

    default:
      return null;
  }
}
