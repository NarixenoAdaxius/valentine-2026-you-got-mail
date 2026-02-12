import { compileMDX } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";

/**
 * Compile MDX source string into React elements (RSC-compatible)
 */
export async function compileMdxContent(
  source: string,
  vars: Record<string, unknown> = {}
) {
  // Simple variable interpolation: replace {vars.key} with values
  let processedSource = source;
  for (const [key, value] of Object.entries(vars)) {
    const regex = new RegExp(`\\{vars\\.${key}\\}`, "g");
    processedSource = processedSource.replace(regex, String(value ?? ""));
  }

  const { content } = await compileMDX({
    source: processedSource,
    components: mdxComponents as Parameters<typeof compileMDX>[0]["components"],
    options: {
      parseFrontmatter: false,
    },
  });

  return content;
}

/**
 * Get a default MDX template by step type
 */
export function getDefaultTemplate(type: string): string {
  const templates: Record<string, string> = {
    cover: `# {vars.title}

Tap the envelope to open your letter!`,
    letter: `# {vars.title}

{vars.body}`,
    question: `**{vars.header}**

*{vars.question}*`,
    decline: `**{vars.header}**

*{vars.question}*

{vars.reactionText}`,
    accepted: `# {vars.title}

Happy Valentine's Day!`,
    end: `## {vars.title}

{vars.body}

{vars.exitMessage}`,
  };

  return templates[type] || "";
}
