"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PaperCard from "@/components/ui/PaperCard";
import NextButton from "@/components/ui/NextButton";
import Confetti from "@/components/ui/Confetti";
import StickerLayer from "@/components/ui/StickerLayer";
import type { ExperienceStep } from "@/types/experience";

interface AcceptedScreenProps {
  step: ExperienceStep;
  onNext?: () => void;
}

export default function AcceptedScreen({ step, onNext }: AcceptedScreenProps) {
  const title =
    (step.vars?.title as string) || "YAY!! HAPPY VALENTINES DAY MGA EAs";
  const stickerSrc =
    (step.vars?.stickerSrc as string) || "/presets/stickers/round-flower.png";
  const nextLabel = step.ui.buttonLabels?.next || "Next ->";
  const hasNext = !!step.next.default;

  return (
    <motion.div
      className="relative min-h-[100dvh] bg-pink-grid flex flex-col items-center justify-center overflow-hidden px-4 py-8"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Confetti trigger={true} />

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

      <PaperCard paperStyle="lined" tilt={-2}>
        {/* Title */}
        <motion.h1
          className="valentine-title text-2xl sm:text-3xl text-center mb-6 leading-tight"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          {title}
        </motion.h1>

        {/* Big happy sticker */}
        <motion.div
          className="flex justify-center my-6"
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: 0.5,
            type: "spring",
            stiffness: 200,
            damping: 10,
          }}
        >
          <Image
            src={stickerSrc}
            alt="happy sticker"
            width={120}
            height={120}
            className="object-contain"
            unoptimized
          />
        </motion.div>

        {/* Next button */}
        {hasNext && onNext && (
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <NextButton label={nextLabel} onClick={onNext} />
          </motion.div>
        )}
      </PaperCard>

      <StickerLayer stickers={step.ui.stickers} />
    </motion.div>
  );
}
