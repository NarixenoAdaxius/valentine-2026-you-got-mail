import dbConnect from "./db";
import ExperienceModel from "./models/Experience";
import type { Experience } from "@/types/experience";
import { generateSlug } from "./slug";
import bcrypt from "bcryptjs";

// ─── Repository functions ───

export async function createExperience(
  data: Partial<Experience> & { title: string },
  password?: string
): Promise<Experience> {
  await dbConnect();

  const slug = data.slug || generateSlug();
  const hashedPassword = password
    ? await bcrypt.hash(password, 10)
    : undefined;

  const doc = await ExperienceModel.create({
    ...data,
    slug,
    ownerPassword: hashedPassword,
  });

  return docToExperience(doc);
}

export async function getExperienceBySlug(
  slug: string
): Promise<Experience | null> {
  await dbConnect();
  const doc = await ExperienceModel.findOne({ slug }).lean();
  if (!doc) return null;
  return leanToExperience(doc);
}

export async function getExperienceById(
  id: string
): Promise<Experience | null> {
  await dbConnect();
  const doc = await ExperienceModel.findById(id).lean();
  if (!doc) return null;
  return leanToExperience(doc);
}

export async function listExperiences(): Promise<Experience[]> {
  await dbConnect();
  const docs = await ExperienceModel.find()
    .sort({ updatedAt: -1 })
    .lean();
  return docs.map(leanToExperience);
}

export async function updateExperience(
  id: string,
  data: Partial<Experience>
): Promise<Experience | null> {
  await dbConnect();
  const doc = await ExperienceModel.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true }
  ).lean();
  if (!doc) return null;
  return leanToExperience(doc);
}

export async function deleteExperience(id: string): Promise<boolean> {
  await dbConnect();
  const result = await ExperienceModel.findByIdAndDelete(id);
  return !!result;
}

export async function verifyExperiencePassword(
  id: string,
  password: string
): Promise<boolean> {
  await dbConnect();
  const doc = await ExperienceModel.findById(id)
    .select("ownerPassword")
    .lean();
  if (!doc?.ownerPassword) return true; // no password set
  return bcrypt.compare(password, doc.ownerPassword);
}

// ─── Helpers ───

function docToExperience(doc: InstanceType<typeof ExperienceModel>): Experience {
  const obj = doc.toObject();
  return {
    ...obj,
    _id: obj._id.toString(),
    ownerPassword: undefined, // never expose
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function leanToExperience(doc: any): Experience {
  return {
    ...doc,
    _id: doc._id.toString(),
    ownerPassword: undefined,
  };
}
