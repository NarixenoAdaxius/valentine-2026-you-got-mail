"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ChoiceButtonsProps {
  onYes: () => void;
  onNo: () => void;
  yesLabel?: string;
  noLabel?: string;
  yesScale?: number; // 1 = normal, grows each decline
  noScale?: number; // 1 = normal, shrinks each decline
  noVisible?: boolean;
  yesImage?: string;
  noImage?: string;
}

export default function ChoiceButtons({
  onYes,
  onNo,
  yesScale = 1,
  noScale = 1,
  noVisible = true,
  yesImage = "/presets/stickers/yes.png",
  noImage = "/presets/stickers/no.png",
}: ChoiceButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-6 mt-6">
      <motion.button
        onClick={onYes}
        whileHover={{ scale: yesScale * 1.1 }}
        whileTap={{ scale: yesScale * 0.95 }}
        animate={{ scale: yesScale }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        className="relative focus:outline-none cursor-pointer"
        aria-label="Yes"
      >
        <Image
          src={yesImage}
          alt="Yes"
          width={Math.round(80 * yesScale)}
          height={Math.round(80 * yesScale)}
          className="object-contain drop-shadow-lg"
          unoptimized
        />
      </motion.button>

      <AnimatePresence>
        {noVisible && (
          <motion.button
            onClick={onNo}
            whileHover={{ scale: noScale * 1.05 }}
            whileTap={{ scale: noScale * 0.9 }}
            animate={{ scale: noScale }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="relative focus:outline-none cursor-pointer"
            aria-label="No"
          >
            <Image
              src={noImage}
              alt="No"
              width={Math.round(70 * noScale)}
              height={Math.round(70 * noScale)}
              className="object-contain drop-shadow-lg"
              unoptimized
            />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
