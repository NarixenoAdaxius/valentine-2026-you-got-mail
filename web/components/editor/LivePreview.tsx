"use client";

import ExperiencePlayer from "@/components/player/ExperiencePlayer";
import type { Experience } from "@/types/experience";

interface LivePreviewProps {
  experience: Experience;
}

export default function LivePreview({ experience }: LivePreviewProps) {
  return (
    <div className="relative">
      {/* Mobile phone frame */}
      <div
        className="relative bg-black rounded-[2.5rem] p-3 shadow-2xl"
        style={{ width: 375, height: 700 }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-50" />

        {/* Screen */}
        <div className="w-full h-full rounded-[2rem] overflow-hidden bg-pink-100">
          <div className="w-full h-full overflow-y-auto">
            <ExperiencePlayer experience={experience} />
          </div>
        </div>
      </div>
    </div>
  );
}
