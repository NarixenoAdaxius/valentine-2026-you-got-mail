"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { StickerPlacement } from "@/types/experience";

interface StickerLayerProps {
  stickers: StickerPlacement[];
}

export default function StickerLayer({ stickers }: StickerLayerProps) {
  if (!stickers || stickers.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {stickers.map((sticker, i) => (
        <motion.div
          key={`${sticker.src}-${i}`}
          className="absolute"
          style={{
            left: `${sticker.x}%`,
            top: `${sticker.y}%`,
            transform: `translate(-50%, -50%) rotate(${sticker.rotate || 0}deg)`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 15,
            delay: 0.2 + i * 0.1,
          }}
        >
          <Image
            src={sticker.src}
            alt="sticker"
            width={sticker.size}
            height={sticker.size}
            className="object-contain"
            unoptimized
          />
        </motion.div>
      ))}
    </div>
  );
}
