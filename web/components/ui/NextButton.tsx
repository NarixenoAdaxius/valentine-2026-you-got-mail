"use client";

import { motion } from "framer-motion";

interface NextButtonProps {
  label?: string;
  onClick: () => void;
  className?: string;
}

export default function NextButton({
  label = "Next ->",
  onClick,
  className = "",
}: NextButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        inline-block px-5 py-2 mt-4
        bg-pink-400/80 hover:bg-pink-500/90
        text-white font-medium text-sm
        rounded shadow-md
        border border-pink-300
        cursor-pointer
        underline underline-offset-2 decoration-white/60
        font-serif italic
        transition-colors
        ${className}
      `}
    >
      {label}
    </motion.button>
  );
}
