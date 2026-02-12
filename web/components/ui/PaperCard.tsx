"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PaperCardProps {
  children: ReactNode;
  paperStyle?: "lined" | "plain" | "vintage";
  className?: string;
  tilt?: number;
}

export default function PaperCard({
  children,
  paperStyle = "lined",
  className = "",
  tilt = -2,
}: PaperCardProps) {
  const paperBg =
    paperStyle === "lined"
      ? "bg-[#faf6f0]"
      : paperStyle === "vintage"
        ? "bg-[#f5ead6]"
        : "bg-white";

  return (
    <motion.div
      initial={{ y: 60, opacity: 0, rotate: tilt }}
      animate={{ y: 0, opacity: 1, rotate: tilt }}
      exit={{ y: -40, opacity: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`
        relative mx-auto w-[90vw] max-w-[400px]
        ${paperBg} rounded-sm shadow-xl
        overflow-hidden
        ${className}
      `}
      style={{
        boxShadow:
          "4px 6px 20px rgba(0,0,0,0.15), -2px -1px 8px rgba(0,0,0,0.05)",
      }}
    >
      {/* Lined paper effect */}
      {paperStyle === "lined" && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 31px, #e8ddd3 31px, #e8ddd3 32px)",
            backgroundPosition: "0 40px",
          }}
        />
      )}

      {/* Vintage paper texture overlay */}
      {paperStyle === "vintage" && (
        <div className="absolute inset-0 pointer-events-none opacity-10 bg-gradient-to-br from-amber-900 via-transparent to-amber-800" />
      )}

      {/* Paper fold shadow at top */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-black/5 to-transparent pointer-events-none" />

      <div className="relative z-10 p-6 sm:p-8">{children}</div>
    </motion.div>
  );
}
