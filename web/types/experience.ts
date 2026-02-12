// ─── Types for the "You Got Mail" Valentine Experience ───

export type StepType =
  | "cover"
  | "letter"
  | "question"
  | "decline"
  | "accepted"
  | "end";

export type ButtonBehavior = "normal" | "dodge" | "shrink" | "hide";

export interface StickerPlacement {
  src: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  size: number; // px
  rotate?: number; // degrees
}

export interface StepUI {
  stickers: StickerPlacement[];
  buttonLabels?: {
    yes?: string;
    no?: string;
    next?: string;
  };
  buttonBehavior?: ButtonBehavior;
  backgroundOverride?: string;
}

export interface StepNext {
  default?: string; // next step id
  onYes?: string;
  onNo?: string;
}

export interface ExperienceStep {
  id: string;
  type: StepType;
  mdxTemplate?: string; // template name or inline MDX
  vars?: Record<string, unknown>;
  ui: StepUI;
  next: StepNext;
}

export interface ExperienceTheme {
  background: string; // "pink-grid" | "floral" | custom CSS
  paperStyle: string; // "lined" | "plain" | "vintage"
  accentColor: string;
  fontFamily?: string;
}

export interface ExperienceAssets {
  envelope?: string;
  stickers: string[];
}

export interface Experience {
  _id?: string;
  slug: string;
  ownerPassword?: string;
  title: string;
  theme: ExperienceTheme;
  assets: ExperienceAssets;
  steps: ExperienceStep[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

// ─── Default factories ───

export function createDefaultTheme(): ExperienceTheme {
  return {
    background: "pink-grid",
    paperStyle: "lined",
    accentColor: "#e91e8c",
    fontFamily: "serif",
  };
}

export function createDefaultStep(
  type: StepType,
  id: string
): ExperienceStep {
  return {
    id,
    type,
    mdxTemplate: type,
    vars: {},
    ui: {
      stickers: [],
      buttonLabels: {},
      buttonBehavior: "normal",
    },
    next: {},
  };
}
