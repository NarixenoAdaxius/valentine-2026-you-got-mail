"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PaperCard from "@/components/ui/PaperCard";
import ChoiceButtons from "@/components/ui/ChoiceButtons";
import StickerLayer from "@/components/ui/StickerLayer";
import type { ExperienceStep } from "@/types/experience";

interface QuestionScreenProps {
  step: ExperienceStep;
  onYes: () => void;
  onNo: () => void;
  declineCount?: number;
}

export default function QuestionScreen({
  step,
  onYes,
  onNo,
  declineCount = 0,
}: QuestionScreenProps) {
  const header =
    (step.vars?.header as string) || "BUT OFC TATANUNGIN KO MUNA KAYO.. \ud83e\udd14";
  const question =
    (step.vars?.question as string) || "Will you be my Valentine ?";
  const stickerSrc =
    (step.vars?.stickerSrc as string) || "/presets/stickers/round-flower.png";

  // Scale buttons based on decline count
  const yesScale = 1 + declineCount * 0.15;
  const noScale = Math.max(0.3, 1 - declineCount * 0.15);

  return (
    <motion.div
      className="relative min-h-[100dvh] bg-pink-grid flex flex-col items-center justify-center overflow-hidden px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Decorative flowers */}
      <div className="absolute top-0 left-0 pointer-events-none">
        <Image
          src="/presets/stickers/pink-flower.png"
          alt=""
          width={80}
          height={80}
          className="opacity-50"
          unoptimized
        />
      </div>
      <div className="absolute top-0 right-0 pointer-events-none">
        <Image
          src="/presets/stickers/orange-flower.png"
          alt=""
          width={70}
          height={70}
          className="opacity-50"
          unoptimized
        />
      </div>

      <PaperCard paperStyle="lined" tilt={-1}>
        {/* Header text */}
        <motion.h2
          className="valentine-title text-lg sm:text-xl mb-4 leading-tight"
          initial={{ x: -15, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {header}
        </motion.h2>

        {/* Question */}
        <motion.p
          className="valentine-script text-xl sm:text-2xl text-center my-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {question}
        </motion.p>

        {/* Sticker */}
        <motion.div
          className="flex justify-center my-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <Image
            src={stickerSrc}
            alt="cute sticker"
            width={80}
            height={80}
            className="object-contain"
            unoptimized
          />
        </motion.div>

        {/* Yes/No buttons */}
        <ChoiceButtons
          onYes={onYes}
          onNo={onNo}
          yesScale={yesScale}
          noScale={noScale}
          noVisible={true}
        />
      </PaperCard>

      {/* Bottom roses */}
      <div className="absolute bottom-4 left-4 pointer-events-none opacity-40">
        <Image
          src="/presets/stickers/blue-flower.png"
          alt=""
          width={60}
          height={60}
          unoptimized
        />
      </div>

      <StickerLayer stickers={step.ui.stickers} />
    </motion.div>
  );
}
