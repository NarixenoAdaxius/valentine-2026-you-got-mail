"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import PaperCard from "@/components/ui/PaperCard";
import ChoiceButtons from "@/components/ui/ChoiceButtons";
import StickerLayer from "@/components/ui/StickerLayer";
import type { ExperienceStep } from "@/types/experience";

interface DeclineScreenProps {
  step: ExperienceStep;
  declineIndex: number; // which decline slide we're on (0-based)
  totalDeclines: number;
  onYes: () => void;
  onNo: () => void;
}

export default function DeclineScreen({
  step,
  declineIndex,
  totalDeclines,
  onYes,
  onNo,
}: DeclineScreenProps) {
  const header =
    (step.vars?.header as string) || "BUT OFC TATANUNGIN KO MUNA KAYO.. \ud83e\udd14";
  const question =
    (step.vars?.question as string) || "Will you be my Valentine ?";
  const reactionText =
    (step.vars?.reactionText as string) || "";
  const stickerSrc =
    (step.vars?.stickerSrc as string) || "/presets/stickers/round-flower.png";

  // Progressive button behavior
  const yesScale = 1 + (declineIndex + 1) * 0.2;
  const noScale = Math.max(0.2, 1 - (declineIndex + 1) * 0.2);
  const isLastDecline = declineIndex >= totalDeclines - 1;
  const noVisible = !isLastDecline;

  // Choose yes image based on how many declines
  const yesImage =
    isLastDecline
      ? "/presets/stickers/yes-final.png"
      : "/presets/stickers/yes.png";

  return (
    <motion.div
      className="relative min-h-[100dvh] bg-pink-grid flex flex-col items-center justify-center overflow-hidden px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Decorative flowers */}
      <div className="absolute top-2 left-2 pointer-events-none">
        <Image
          src="/presets/stickers/pink-flower.png"
          alt=""
          width={70}
          height={70}
          className="opacity-50"
          unoptimized
        />
      </div>
      <div className="absolute top-2 right-2 pointer-events-none">
        <Image
          src="/presets/stickers/orange-flower.png"
          alt=""
          width={60}
          height={60}
          className="opacity-50"
          unoptimized
        />
      </div>

      <PaperCard paperStyle="lined" tilt={-1}>
        {/* Header */}
        <motion.h2
          className="valentine-title text-lg sm:text-xl mb-4 leading-tight"
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          {header}
        </motion.h2>

        {/* Question */}
        <motion.p
          className="valentine-script text-xl sm:text-2xl text-center my-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {question}
        </motion.p>

        {/* Reaction: sticker + text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`decline-${declineIndex}`}
            className="flex items-center gap-3 my-4"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Image
              src={stickerSrc}
              alt="reaction"
              width={60}
              height={60}
              className="object-contain flex-shrink-0"
              unoptimized
            />
            {reactionText && (
              <p className="valentine-script text-sm sm:text-base italic">
                {reactionText}
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Last decline: extra message */}
        {isLastDecline && (
          <motion.p
            className="text-xs text-center text-pink-600/70 mb-2 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            press mo na, no choice ka na (uy wag ka mag exit sa website ah :( HAHA)
          </motion.p>
        )}

        {/* Buttons */}
        <ChoiceButtons
          onYes={onYes}
          onNo={onNo}
          yesScale={yesScale}
          noScale={noScale}
          noVisible={noVisible}
          yesImage={yesImage}
        />
      </PaperCard>

      <StickerLayer stickers={step.ui.stickers} />
    </motion.div>
  );
}
