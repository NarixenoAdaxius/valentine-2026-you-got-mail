"use client";

import type { ExperienceTheme } from "@/types/experience";

interface ThemeSelectorProps {
  theme: ExperienceTheme;
  onChange: (theme: ExperienceTheme) => void;
}

const presets: { name: string; theme: ExperienceTheme }[] = [
  {
    name: "Pink Grid",
    theme: {
      background: "pink-grid",
      paperStyle: "lined",
      accentColor: "#e91e8c",
      fontFamily: "serif",
    },
  },
  {
    name: "Floral",
    theme: {
      background: "floral",
      paperStyle: "vintage",
      accentColor: "#d4577a",
      fontFamily: "serif",
    },
  },
  {
    name: "Pastel",
    theme: {
      background: "pastel",
      paperStyle: "plain",
      accentColor: "#b48ed2",
      fontFamily: "sans-serif",
    },
  },
];

export default function ThemeSelector({
  theme,
  onChange,
}: ThemeSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-xs text-gray-600 font-medium">Theme Preset</label>
      <div className="flex gap-2">
        {presets.map((p) => (
          <button
            key={p.name}
            onClick={() => onChange(p.theme)}
            className={`
              px-3 py-1.5 text-xs rounded border transition-colors
              ${
                theme.background === p.theme.background
                  ? "bg-pink-100 border-pink-400 text-pink-700"
                  : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
              }
            `}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div>
        <label className="text-xs text-gray-600">Accent Color</label>
        <input
          type="color"
          value={theme.accentColor}
          onChange={(e) =>
            onChange({ ...theme, accentColor: e.target.value })
          }
          className="block w-8 h-8 rounded border border-gray-300 cursor-pointer"
        />
      </div>
    </div>
  );
}
