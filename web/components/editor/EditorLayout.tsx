"use client";

import { useState, useCallback, useEffect } from "react";
import StepList from "./StepList";
import StepEditor from "./StepEditor";
import LivePreview from "./LivePreview";
import type { Experience, ExperienceStep } from "@/types/experience";
import { createDefaultStep, createDefaultTheme } from "@/types/experience";

interface EditorLayoutProps {
  initialExperience?: Experience;
}

function createBlankExperience(): Experience {
  return {
    slug: "",
    title: "My Valentine",
    theme: createDefaultTheme(),
    assets: { stickers: [] },
    steps: [
      {
        ...createDefaultStep("cover", "cover"),
        vars: {
          title: "YOU GOT",
          subtitle: "mail",
          envelopeSrc: "/presets/stickers/you-got-mail.png",
        },
        next: { default: "letter" },
      },
      {
        ...createDefaultStep("letter", "letter"),
        vars: {
          title: "HI THERE",
          body: "Happy Valentine's Day! I made this for you.",
          stickerSrc: "/presets/stickers/round-flower.png",
        },
        next: { default: "question" },
      },
      {
        ...createDefaultStep("question", "question"),
        vars: {
          header: "But of course, I have to ask...",
          question: "Will you be my Valentine?",
          stickerSrc: "/presets/stickers/round-flower.png",
        },
        next: { onYes: "accepted", onNo: "decline-1" },
      },
      {
        ...createDefaultStep("decline", "decline-1"),
        vars: {
          header: "But of course, I have to ask...",
          question: "Will you be my Valentine?",
          reactionText: "Are you sure? Press yes na!",
          stickerSrc: "/presets/stickers/pink-flower.png",
        },
        next: { onYes: "accepted" },
      },
      {
        ...createDefaultStep("accepted", "accepted"),
        vars: {
          title: "YAY!! HAPPY VALENTINES DAY!",
          stickerSrc: "/presets/stickers/pink-flower.png",
        },
        next: { default: "end" },
      },
      {
        ...createDefaultStep("end", "end"),
        vars: {
          title: "Thanks for reading!",
          body: "See you soon!",
          exitMessage: "You can close this page now.",
        },
        next: {},
      },
    ],
  };
}

export default function EditorLayout({
  initialExperience,
}: EditorLayoutProps) {
  const [experience, setExperience] = useState<Experience>(
    initialExperience || createBlankExperience()
  );
  const [selectedStepId, setSelectedStepId] = useState<string>(
    experience.steps[0]?.id || "cover"
  );
  const [saving, setSaving] = useState(false);
  const [shareUrl, setShareUrl] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const selectedStep = experience.steps.find((s) => s.id === selectedStepId);

  // Update a step in the experience
  const updateStep = useCallback(
    (stepId: string, updates: Partial<ExperienceStep>) => {
      setExperience((prev) => ({
        ...prev,
        steps: prev.steps.map((s) =>
          s.id === stepId ? { ...s, ...updates } : s
        ),
      }));
    },
    []
  );

  // Add a new decline step
  const addDeclineStep = useCallback(() => {
    setExperience((prev) => {
      const declineCount = prev.steps.filter(
        (s) => s.type === "decline"
      ).length;
      const newId = `decline-${declineCount + 1}`;
      const newStep: ExperienceStep = {
        ...createDefaultStep("decline", newId),
        vars: {
          header: "But of course, I have to ask...",
          question: "Will you be my Valentine?",
          reactionText: "Please say yes!",
          stickerSrc: "/presets/stickers/round-flower.png",
        },
        next: { onYes: "accepted" },
      };

      // Insert before accepted step
      const acceptedIdx = prev.steps.findIndex(
        (s) => s.type === "accepted"
      );
      const newSteps = [...prev.steps];
      if (acceptedIdx >= 0) {
        newSteps.splice(acceptedIdx, 0, newStep);
      } else {
        newSteps.push(newStep);
      }

      // Wire up the previous decline/question to point to new decline
      const questionStep = newSteps.find((s) => s.type === "question");
      if (questionStep) {
        // Find the last decline before this new one
        const declines = newSteps.filter((s) => s.type === "decline");
        if (declines.length > 1) {
          const prevDecline = declines[declines.length - 2];
          prevDecline.next = { ...prevDecline.next, onNo: newId };
        } else if (questionStep) {
          questionStep.next = {
            ...questionStep.next,
            onNo: newId,
          };
        }
      }

      return { ...prev, steps: newSteps };
    });
  }, []);

  // Remove a decline step
  const removeStep = useCallback(
    (stepId: string) => {
      setExperience((prev) => ({
        ...prev,
        steps: prev.steps.filter((s) => s.id !== stepId),
      }));
      if (selectedStepId === stepId) {
        setSelectedStepId(experience.steps[0]?.id || "cover");
      }
    },
    [selectedStepId, experience.steps]
  );

  // Save experience
  const handleSave = useCallback(async () => {
    setSaving(true);
    setMessage("");
    try {
      const isNew = !experience._id;
      const url = isNew
        ? "/api/experience"
        : `/api/experience/${experience._id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(experience),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const saved = await res.json();
      setExperience(saved);

      const baseUrl =
        process.env.NEXT_PUBLIC_BASE_URL || window.location.origin;
      const link = `${baseUrl}/v/${saved.slug}`;
      setShareUrl(link);
      setMessage("Saved successfully!");
    } catch (err) {
      setMessage(`Error saving: ${err instanceof Error ? err.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  }, [experience]);

  // Copy share link
  const copyShareLink = useCallback(() => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      setMessage("Link copied!");
    }
  }, [shareUrl]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold text-pink-600">
            You Got Mail Editor
          </h1>
          <input
            type="text"
            value={experience.title}
            onChange={(e) =>
              setExperience((prev) => ({ ...prev, title: e.target.value }))
            }
            className="px-2 py-1 border border-gray-300 rounded text-sm"
            placeholder="Experience title"
          />
        </div>
        <div className="flex items-center gap-2">
          {shareUrl && (
            <button
              onClick={copyShareLink}
              className="px-3 py-1.5 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors"
            >
              Copy Link
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-1.5 bg-pink-500 text-white text-sm rounded hover:bg-pink-600 disabled:opacity-50 transition-colors"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </header>

      {/* Message bar */}
      {message && (
        <div className="bg-blue-50 border-b border-blue-200 px-4 py-2 text-sm text-blue-700">
          {message}
          {shareUrl && (
            <span className="ml-2 font-mono text-xs">{shareUrl}</span>
          )}
        </div>
      )}

      {/* Three-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Step list */}
        <div className="w-56 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0">
          <StepList
            steps={experience.steps}
            selectedStepId={selectedStepId}
            onSelectStep={setSelectedStepId}
            onAddDecline={addDeclineStep}
            onRemoveStep={removeStep}
          />
        </div>

        {/* Center: Live preview */}
        <div className="flex-1 flex items-center justify-center bg-gray-100 p-4 overflow-hidden">
          <LivePreview experience={experience} />
        </div>

        {/* Right: Step properties */}
        <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0">
          {selectedStep ? (
            <StepEditor
              step={selectedStep}
              onUpdate={(updates) => updateStep(selectedStepId, updates)}
            />
          ) : (
            <div className="p-4 text-gray-500 text-sm">
              Select a step to edit.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
