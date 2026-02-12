"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import EnvelopeGraphic from "@/components/ui/EnvelopeGraphic";
import StickerLayer from "@/components/ui/StickerLayer";
import type { ExperienceStep } from "@/types/experience";

interface CoverScreenProps {
  step: ExperienceStep;
  onNext: () => void;
}

export default function CoverScreen({ step, onNext }: CoverScreenProps) {
  const title = (step.vars?.title as string) || "YOU GOT";
  const subtitle = (step.vars?.subtitle as string) || "mail";
  const envelopeSrc =
    (step.vars?.envelopeSrc as string) || "/presets/stickers/you-got-mail.png";

  return (
    <motion.div
      className="relative min-h-[100dvh] bg-pink-grid flex flex-col items-center justify-center overflow-hidden px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      {/* Decorative flowers */}
      <motion.div
        className="absolute top-4 right-4 w-24 h-24 opacity-70"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: "spring" }}
      >
        <Image
          src="/presets/stickers/pink-flower.png"
          alt=""
          width={96}
          height={96}
          className="object-contain"
          unoptimized
        />
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-4 w-20 h-20 opacity-60"
        initial={{ scale: 0, rotate: 20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        <Image
          src="/presets/stickers/blue-flower.png"
          alt=""
          width={80}
          height={80}
          className="object-contain"
          unoptimized
        />
      </motion.div>

      <motion.div
        className="absolute top-20 left-6 w-16 h-16 opacity-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, type: "spring" }}
      >
        <Image
          src="/presets/stickers/orange-flower.png"
          alt=""
          width={64}
          height={64}
          className="object-contain"
          unoptimized
        />
      </motion.div>

      {/* Main title */}
      <motion.div
        className="text-center mb-4 z-10"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <h1 className="cover-text-you bg-gradient-to-r from-pink-400 via-rose-300 to-pink-500 bg-clip-text text-transparent">
          {title}
        </h1>
        <h2 className="cover-text-got mt-[-0.5rem]">{subtitle}</h2>
      </motion.div>

      {/* Envelope */}
      <motion.div
        className="z-10 mt-4"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring" }}
      >
        <EnvelopeGraphic onClick={onNext} src={envelopeSrc} />
      </motion.div>

      {/* Tap hint */}
      <motion.p
        className="mt-6 text-pink-600/70 text-sm italic z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        tap the envelope ~
      </motion.p>

      {/* Stickers from config */}
      <StickerLayer stickers={step.ui.stickers} />
    </motion.div>
  );
}
