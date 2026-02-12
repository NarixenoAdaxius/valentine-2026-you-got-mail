import Image from "next/image";
import type { ReactNode } from "react";
import type { MDXComponents } from "mdx/types";

// ─── Custom MDX Components ───

function Title({ children }: { children: ReactNode }) {
  return (
    <h1 className="valentine-title text-2xl sm:text-3xl text-center mb-4">
      {children}
    </h1>
  );
}

function Subtitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="valentine-script text-lg sm:text-xl text-center mb-3">
      {children}
    </h2>
  );
}

function KawaiiSticker({ src, size = 80 }: { src: string; size?: number }) {
  return (
    <div className="flex justify-center my-4">
      <Image
        src={src}
        alt="sticker"
        width={size}
        height={size}
        className="object-contain"
        unoptimized
      />
    </div>
  );
}

function ImageCard({
  src,
  caption,
}: {
  src: string;
  caption?: string;
}) {
  return (
    <div className="flex justify-center my-4">
      <div className="bg-white p-2 pb-6 shadow-lg rotate-[-2deg] max-w-[200px]">
        <Image
          src={src}
          alt={caption || "photo"}
          width={180}
          height={180}
          className="object-cover"
          unoptimized
        />
        {caption && (
          <p className="text-center text-xs mt-1 text-gray-600 italic">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Export component map for MDX ───

export const mdxComponents: MDXComponents = {
  // Custom components
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Title: Title as any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Subtitle: Subtitle as any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  KawaiiSticker: KawaiiSticker as any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ImageCard: ImageCard as any,
  // Default HTML element overrides
  h1: (props) => (
    <h1
      className="valentine-title text-2xl sm:text-3xl text-center mb-4"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="valentine-script text-lg sm:text-xl text-center mb-3"
      {...props}
    />
  ),
  p: (props) => (
    <p
      className="valentine-script text-sm sm:text-base leading-relaxed mb-3"
      {...props}
    />
  ),
  strong: (props) => (
    <strong className="valentine-title font-bold" {...props} />
  ),
  em: (props) => <em className="valentine-script" {...props} />,
};
