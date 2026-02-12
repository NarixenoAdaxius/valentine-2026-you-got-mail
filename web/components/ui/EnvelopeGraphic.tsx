"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface EnvelopeGraphicProps {
  onClick: () => void;
  src?: string;
}

export default function EnvelopeGraphic({
  onClick,
  src = "/presets/stickers/you-got-mail.png",
}: EnvelopeGraphicProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative cursor-pointer focus:outline-none"
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.08, rotate: 2 }}
      whileTap={{ scale: 0.95, rotate: -5 }}
      aria-label="Open envelope"
    >
      <Image
        src={src}
        alt="Envelope - tap to open"
        width={260}
        height={200}
        className="object-contain drop-shadow-2xl"
        priority
        unoptimized
      />
      {/* Wax seal glow */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-amber-400/30 blur-md"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.button>
  );
}
