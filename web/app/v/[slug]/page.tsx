import { notFound } from "next/navigation";
import { getExperienceBySlug } from "@/lib/experienceRepo";
import ExperiencePlayer from "@/components/player/ExperiencePlayer";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const experience = await getExperienceBySlug(slug);
    if (!experience) {
      return { title: "Not Found" };
    }
    return {
      title: `${experience.title} | You Got Mail`,
      description: "You've got a special Valentine's letter!",
      openGraph: {
        title: `${experience.title} | You Got Mail`,
        description: "You've got a special Valentine's letter!",
      },
    };
  } catch {
    return { title: "You Got Mail" };
  }
}

export default async function ExperiencePage({ params }: PageProps) {
  const { slug } = await params;

  let experience;
  try {
    experience = await getExperienceBySlug(slug);
  } catch {
    // DB error — fallback to demo mode handled below
  }

  // If no DB experience found, use demo mode
  if (!experience) {
    // Check if this is the "demo" slug — show built-in demo
    if (slug === "demo") {
      const { getDemoExperience } = await import("@/lib/demo");
      experience = getDemoExperience();
    } else {
      notFound();
    }
  }

  return <ExperiencePlayer experience={experience} />;
}
