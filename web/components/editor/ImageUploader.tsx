"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
}

// ─── Asset Categories ───

const presetStickers = [
  "/presets/stickers/pink-flower.png",
  "/presets/stickers/blue-flower.png",
  "/presets/stickers/orange-flower.png",
  "/presets/stickers/round-flower.png",
  "/presets/stickers/letter.png",
  "/presets/stickers/you-got-mail.png",
  "/presets/stickers/yes.png",
  "/presets/stickers/no.png",
  "/presets/stickers/yes-final.png",
  "/presets/stickers/mail-background-1.png",
  "/presets/stickers/mail-background-2.png",
];

const presetGifs = [
  "/presets/gifs/cinnamoroll.gif",
  "/presets/gifs/cinnamoroll (2).gif",
  "/presets/gifs/cinnamoroll-cute.gif",
  "/presets/gifs/cinnamoroll-sanrio.gif",
  "/presets/gifs/bubu-dancing-dance.gif",
  "/presets/gifs/bubu-dudu-sseeyall.gif",
  "/presets/gifs/birbhaus-gojill.gif",
  "/presets/gifs/cute-cat.gif",
  "/presets/gifs/jigglypuff-pokemon.gif",
  "/presets/gifs/pokemon-eevee.gif",
  "/presets/gifs/nodding-nod.gif",
  "/presets/gifs/sad.gif",
  "/presets/gifs/heart-broken-broken-heart.gif",
];

const presetPhotos = Array.from({ length: 32 }, (_, i) => {
  const n = i + 1;
  // p2, p26, p27 are .png; rest are .jpg
  const ext = [2, 26, 27].includes(n) ? "png" : "jpg";
  return `/presets/photos/p${n}.${ext}`;
});

type PresetTab = "stickers" | "gifs" | "photos";

export default function ImageUploader({
  value,
  onChange,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [showPresets, setShowPresets] = useState(false);
  const [activeTab, setActiveTab] = useState<PresetTab>("stickers");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = useCallback(
    async (file: File) => {
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) throw new Error("Upload failed");
        const { url } = await res.json();
        onChange(url);
      } catch (err) {
        console.error("Upload error:", err);
      } finally {
        setUploading(false);
      }
    },
    [onChange]
  );

  const currentPresets =
    activeTab === "stickers"
      ? presetStickers
      : activeTab === "gifs"
        ? presetGifs
        : presetPhotos;

  return (
    <div className="space-y-2">
      {/* Current image preview */}
      {value && (
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 border border-gray-200 rounded overflow-hidden flex-shrink-0 bg-gray-50">
            <Image
              src={value}
              alt="selected"
              width={40}
              height={40}
              className="object-contain w-full h-full"
              unoptimized
            />
          </div>
          <span className="text-xs text-gray-500 truncate flex-1">
            {value.split("/").pop()}
          </span>
          <button
            onClick={() => onChange("")}
            className="text-red-400 hover:text-red-600 text-xs"
          >
            Clear
          </button>
        </div>
      )}

      {/* URL input */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Image URL or upload..."
        className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs"
      />

      <div className="flex gap-2">
        {/* Upload button */}
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="flex-1 px-2 py-1 text-xs bg-gray-100 border border-gray-300 rounded hover:bg-gray-200 disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleUpload(file);
          }}
        />

        {/* Preset picker toggle */}
        <button
          onClick={() => setShowPresets(!showPresets)}
          className="flex-1 px-2 py-1 text-xs bg-pink-50 border border-pink-200 rounded hover:bg-pink-100"
        >
          {showPresets ? "Hide Presets" : "Presets"}
        </button>
      </div>

      {/* Preset picker with tabs */}
      {showPresets && (
        <div className="bg-gray-50 rounded border border-gray-200 overflow-hidden">
          {/* Category tabs */}
          <div className="flex border-b border-gray-200">
            {(["stickers", "gifs", "photos"] as PresetTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  flex-1 px-2 py-1.5 text-xs font-medium capitalize transition-colors
                  ${
                    activeTab === tab
                      ? "bg-white text-pink-600 border-b-2 border-pink-400"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                {tab === "stickers" && "Stickers"}
                {tab === "gifs" && "GIFs"}
                {tab === "photos" && "Photos"}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-5 gap-1 p-2 max-h-48 overflow-y-auto">
            {currentPresets.map((src) => (
              <button
                key={src}
                onClick={() => {
                  onChange(src);
                  setShowPresets(false);
                }}
                className={`
                  w-10 h-10 border rounded overflow-hidden hover:border-pink-400 transition-colors bg-white
                  ${value === src ? "border-pink-500 ring-1 ring-pink-300" : "border-gray-200"}
                `}
                title={src.split("/").pop()}
              >
                <Image
                  src={src}
                  alt=""
                  width={40}
                  height={40}
                  className="object-contain w-full h-full"
                  unoptimized
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
