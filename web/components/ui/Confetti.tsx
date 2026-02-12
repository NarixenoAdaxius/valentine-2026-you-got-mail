"use client";

import { useEffect, useCallback } from "react";
import confetti from "canvas-confetti";

interface ConfettiProps {
  trigger?: boolean;
}

export default function Confetti({ trigger = true }: ConfettiProps) {
  const fire = useCallback(() => {
    // Burst from left
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { x: 0.1, y: 0.6 },
      colors: ["#ff69b4", "#ff1493", "#ffc0cb", "#ffb6c1", "#fff0f5"],
    });

    // Burst from right
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { x: 0.9, y: 0.6 },
      colors: ["#ff69b4", "#ff1493", "#ffc0cb", "#ffb6c1", "#fff0f5"],
    });

    // Center burst
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        colors: [
          "#ff69b4",
          "#ff1493",
          "#ffc0cb",
          "#ffb6c1",
          "#fff0f5",
          "#ffd700",
          "#ff6347",
        ],
      });
    }, 200);
  }, []);

  useEffect(() => {
    if (trigger) {
      fire();
    }
  }, [trigger, fire]);

  return null; // canvas-confetti uses its own canvas
}
