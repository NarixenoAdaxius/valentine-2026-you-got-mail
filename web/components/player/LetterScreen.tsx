"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PaperCard from "@/components/ui/PaperCard";
import NextButton from "@/components/ui/NextButton";
import StickerLayer from "@/components/ui/StickerLayer";
import type { ExperienceStep } from "@/types/experience";

interface LetterScreenProps {
  step: ExperienceStep;
  onNext: () => void;
}

export default function LetterScreen({ step, onNext }: LetterScreenProps) {
  const title = (step.vars?.title as string) || "HI BEEFYS";
  const body =
    (step.vars?.body as string) ||
    "HI MGA KUPAL, HAPPY VALENTINES HAHSDHSA WALA AKONG MAGAWA SO APPRIECIATE NYO NA TOH";
  const stickerSrc =
    (step.vars?.stickerSrc as string) || "/presets/stickers/round-flower.png";
  const nextLabel = step.ui.buttonLabels?.next || "Next ->";

  return (
    <motion.div
      className="relative min-h-[100dvh] bg-pink-grid flex flex-col items-center justify-center overflow-hidden px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Decorative flowers top */}
      <div className="absolute top-0 left-0 right-0 flex justify-between px-4 pt-4 pointer-events-none">
        <Image
          src="/presets/stickers/orange-flower.png"
          alt=""
          width={60}
          height={60}
          className="opacity-60"
          unoptimized
        />
        <Image
          src="/presets/stickers/pink-flower.png"
          alt=""
          width={60}
          height={60}
          className="opacity-60"
          unoptimized
        />
      </div>

      <PaperCard paperStyle="lined" tilt={-2}>
        {/* Title */}
        <motion.h1
          className="valentine-title text-2xl sm:text-3xl text-center mb-6"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {title}
        </motion.h1>

        {/* Corner sticker */}
        <motion.div
          className="absolute top-4 right-4 w-16 h-16"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <Image
            src={stickerSrc}
            alt="sticker"
            width={64}
            height={64}
            className="object-contain"
            unoptimized
          />
        </motion.div>

        {/* Body text */}
        <motion.p
          className="valentine-script text-sm sm:text-base leading-relaxed mb-8 whitespace-pre-line"
          style={{ fontVariant: "small-caps", letterSpacing: "0.05em" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {body}
        </motion.p>

        {/* Next button */}
        <div className="flex justify-end">
          <NextButton label={nextLabel} onClick={onNext} />
        </div>

        {/* Bottom sticker */}
        <motion.div
          className="flex justify-center mt-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <Image
            src="/presets/stickers/letter.png"
            alt=""
            width={50}
            height={50}
            className="object-contain opacity-60"
            unoptimized
          />
        </motion.div>
      </PaperCard>

      {/* Decorative side elements */}
      <div className="absolute bottom-0 left-0 pointer-events-none opacity-40">
        <Image
          src="/presets/stickers/blue-flower.png"
          alt=""
          width={80}
          height={80}
          unoptimized
        />
      </div>

      <StickerLayer stickers={step.ui.stickers} />
    </motion.div>
  );
}
