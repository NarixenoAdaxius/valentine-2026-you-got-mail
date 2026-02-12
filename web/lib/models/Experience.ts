import mongoose, { Schema, Document, Model } from "mongoose";
import type {
  Experience as IExperience,
  ExperienceStep,
  ExperienceTheme,
  ExperienceAssets,
  StickerPlacement,
  StepUI,
  StepNext,
} from "@/types/experience";

// ─── Sub-schemas ───

const StickerPlacementSchema = new Schema<StickerPlacement>(
  {
    src: { type: String, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    size: { type: Number, required: true },
    rotate: { type: Number, default: 0 },
  },
  { _id: false }
);

const StepUISchema = new Schema<StepUI>(
  {
    stickers: { type: [StickerPlacementSchema], default: [] },
    buttonLabels: {
      type: Schema.Types.Mixed,
      default: {},
    },
    buttonBehavior: {
      type: String,
      enum: ["normal", "dodge", "shrink", "hide"],
      default: "normal",
    },
    backgroundOverride: { type: String },
  },
  { _id: false }
);

const StepNextSchema = new Schema<StepNext>(
  {
    default: { type: String },
    onYes: { type: String },
    onNo: { type: String },
  },
  { _id: false }
);

const ExperienceStepSchema = new Schema<ExperienceStep>(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      required: true,
      enum: ["cover", "letter", "question", "decline", "accepted", "end"],
    },
    mdxTemplate: { type: String },
    vars: { type: Schema.Types.Mixed, default: {} },
    ui: { type: StepUISchema, default: () => ({}) },
    next: { type: StepNextSchema, default: () => ({}) },
  },
  { _id: false }
);

const ThemeSchema = new Schema<ExperienceTheme>(
  {
    background: { type: String, default: "pink-grid" },
    paperStyle: { type: String, default: "lined" },
    accentColor: { type: String, default: "#e91e8c" },
    fontFamily: { type: String, default: "serif" },
  },
  { _id: false }
);

const AssetsSchema = new Schema<ExperienceAssets>(
  {
    envelope: { type: String },
    stickers: { type: [String], default: [] },
  },
  { _id: false }
);

// ─── Main Experience schema ───

export interface ExperienceDocument extends Omit<IExperience, "_id">, Document {}

const ExperienceSchema = new Schema<ExperienceDocument>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    ownerPassword: { type: String },
    title: { type: String, required: true },
    theme: { type: ThemeSchema, default: () => ({}) },
    assets: { type: AssetsSchema, default: () => ({}) },
    steps: { type: [ExperienceStepSchema], default: [] },
  },
  {
    timestamps: true,
  }
);

const ExperienceModel: Model<ExperienceDocument> =
  mongoose.models.Experience ||
  mongoose.model<ExperienceDocument>("Experience", ExperienceSchema);

export default ExperienceModel;
