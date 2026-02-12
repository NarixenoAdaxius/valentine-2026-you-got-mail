"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PaperCard from "@/components/ui/PaperCard";
import StickerLayer from "@/components/ui/StickerLayer";
import type { ExperienceStep } from "@/types/experience";

interface EndScreenProps {
  step: ExperienceStep;
  onRestart?: () => void;
}

export default function EndScreen({ step, onRestart }: EndScreenProps) {
  const title =
    (step.vars?.title as string) || "AS FOR THE SUPRISE";
  const body =
    (step.vars?.body as string) || "check nyo discord lol";
  const imageSrc =
    (step.vars?.imageSrc as string) || "";
  const exitMessage =
    (step.vars?.exitMessage as string) || "EXIT NYO na website babush";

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
        {/* Title */}
        <motion.h1
          className="valentine-title text-xl sm:text-2xl text-center mb-2"
          initial={{ y: -15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {title}
        </motion.h1>

        {/* Body */}
        <motion.p
          className="valentine-script text-base sm:text-lg text-center mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {body}
        </motion.p>

        {/* Optional polaroid image */}
        {imageSrc && (
          <motion.div
            className="flex justify-center my-4"
            initial={{ rotate: -5, scale: 0.8, opacity: 0 }}
            animate={{ rotate: -3, scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <div className="bg-white p-2 pb-8 shadow-lg rotate-[-2deg]">
              <Image
                src={imageSrc}
                alt="surprise"
                width={180}
                height={180}
                className="object-cover"
                unoptimized
              />
            </div>
          </motion.div>
        )}

        {/* Exit message */}
        <motion.p
          className="valentine-title text-lg text-center mt-6 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {exitMessage}
        </motion.p>

        {/* Back to start */}
        {onRestart && (
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <motion.button
              onClick={onRestart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-4 py-2 bg-pink-400/70 hover:bg-pink-500/80 text-white text-sm rounded shadow border border-pink-300 underline underline-offset-2 decoration-white/60 font-serif italic cursor-pointer"
            >
              back to start
            </motion.button>
          </motion.div>
        )}
      </PaperCard>

      <StickerLayer stickers={step.ui.stickers} />
    </motion.div>
  );
}
