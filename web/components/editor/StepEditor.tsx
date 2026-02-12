"use client";

import { useCallback } from "react";
import type { ExperienceStep } from "@/types/experience";
import ImageUploader from "./ImageUploader";

interface StepEditorProps {
  step: ExperienceStep;
  onUpdate: (updates: Partial<ExperienceStep>) => void;
}

export default function StepEditor({ step, onUpdate }: StepEditorProps) {
  const updateVar = useCallback(
    (key: string, value: unknown) => {
      onUpdate({
        vars: { ...step.vars, [key]: value },
      });
    },
    [step.vars, onUpdate]
  );

  const updateButtonLabel = useCallback(
    (key: string, value: string) => {
      onUpdate({
        ui: {
          ...step.ui,
          buttonLabels: { ...step.ui.buttonLabels, [key]: value },
        },
      });
    },
    [step.ui, onUpdate]
  );

  return (
    <div className="p-4 space-y-4">
      <h3 className="font-semibold text-sm text-gray-800 uppercase border-b pb-2">
        {step.type} Properties
      </h3>

      {/* Cover fields */}
      {step.type === "cover" && (
        <>
          <Field
            label="Title"
            value={(step.vars?.title as string) || ""}
            onChange={(v) => updateVar("title", v)}
          />
          <Field
            label="Subtitle"
            value={(step.vars?.subtitle as string) || ""}
            onChange={(v) => updateVar("subtitle", v)}
          />
          <div>
            <label className="text-xs text-gray-600 block mb-1">
              Envelope Image
            </label>
            <ImageUploader
              value={(step.vars?.envelopeSrc as string) || ""}
              onChange={(v) => updateVar("envelopeSrc", v)}
            />
          </div>
        </>
      )}

      {/* Letter fields */}
      {step.type === "letter" && (
        <>
          <Field
            label="Title"
            value={(step.vars?.title as string) || ""}
            onChange={(v) => updateVar("title", v)}
          />
          <TextArea
            label="Body"
            value={(step.vars?.body as string) || ""}
            onChange={(v) => updateVar("body", v)}
          />
          <div>
            <label className="text-xs text-gray-600 block mb-1">
              Sticker
            </label>
            <ImageUploader
              value={(step.vars?.stickerSrc as string) || ""}
              onChange={(v) => updateVar("stickerSrc", v)}
            />
          </div>
          <Field
            label="Next Button Label"
            value={step.ui.buttonLabels?.next || "Next ->"}
            onChange={(v) => updateButtonLabel("next", v)}
          />
        </>
      )}

      {/* Question fields */}
      {step.type === "question" && (
        <>
          <Field
            label="Header Text"
            value={(step.vars?.header as string) || ""}
            onChange={(v) => updateVar("header", v)}
          />
          <Field
            label="Question"
            value={(step.vars?.question as string) || ""}
            onChange={(v) => updateVar("question", v)}
          />
          <div>
            <label className="text-xs text-gray-600 block mb-1">
              Sticker
            </label>
            <ImageUploader
              value={(step.vars?.stickerSrc as string) || ""}
              onChange={(v) => updateVar("stickerSrc", v)}
            />
          </div>
        </>
      )}

      {/* Decline fields */}
      {step.type === "decline" && (
        <>
          <Field
            label="Header Text"
            value={(step.vars?.header as string) || ""}
            onChange={(v) => updateVar("header", v)}
          />
          <Field
            label="Question"
            value={(step.vars?.question as string) || ""}
            onChange={(v) => updateVar("question", v)}
          />
          <TextArea
            label="Reaction Text"
            value={(step.vars?.reactionText as string) || ""}
            onChange={(v) => updateVar("reactionText", v)}
          />
          <div>
            <label className="text-xs text-gray-600 block mb-1">
              Reaction Sticker
            </label>
            <ImageUploader
              value={(step.vars?.stickerSrc as string) || ""}
              onChange={(v) => updateVar("stickerSrc", v)}
            />
          </div>
          <div>
            <label className="text-xs text-gray-600 block mb-1">
              Button Behavior
            </label>
            <select
              value={step.ui.buttonBehavior || "normal"}
              onChange={(e) =>
                onUpdate({
                  ui: {
                    ...step.ui,
                    buttonBehavior: e.target.value as ExperienceStep["ui"]["buttonBehavior"],
                  },
                })
              }
              className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
            >
              <option value="normal">Normal</option>
              <option value="shrink">Shrink No button</option>
              <option value="dodge">Dodge (No moves)</option>
              <option value="hide">Hide No button</option>
            </select>
          </div>
        </>
      )}

      {/* Accepted fields */}
      {step.type === "accepted" && (
        <>
          <Field
            label="Title"
            value={(step.vars?.title as string) || ""}
            onChange={(v) => updateVar("title", v)}
          />
          <div>
            <label className="text-xs text-gray-600 block mb-1">
              Sticker
            </label>
            <ImageUploader
              value={(step.vars?.stickerSrc as string) || ""}
              onChange={(v) => updateVar("stickerSrc", v)}
            />
          </div>
          <Field
            label="Next Button Label"
            value={step.ui.buttonLabels?.next || "Next ->"}
            onChange={(v) => updateButtonLabel("next", v)}
          />
        </>
      )}

      {/* End fields */}
      {step.type === "end" && (
        <>
          <Field
            label="Title"
            value={(step.vars?.title as string) || ""}
            onChange={(v) => updateVar("title", v)}
          />
          <TextArea
            label="Body"
            value={(step.vars?.body as string) || ""}
            onChange={(v) => updateVar("body", v)}
          />
          <Field
            label="Exit Message"
            value={(step.vars?.exitMessage as string) || ""}
            onChange={(v) => updateVar("exitMessage", v)}
          />
          <div>
            <label className="text-xs text-gray-600 block mb-1">
              Image (optional)
            </label>
            <ImageUploader
              value={(step.vars?.imageSrc as string) || ""}
              onChange={(v) => updateVar("imageSrc", v)}
            />
          </div>
        </>
      )}
    </div>
  );
}

// ─── Reusable field components ───

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs text-gray-600 block mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs text-gray-600 block mb-1">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm resize-y"
      />
    </div>
  );
}
