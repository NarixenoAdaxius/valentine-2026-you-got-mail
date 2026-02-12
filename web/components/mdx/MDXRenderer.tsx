import { compileMdxContent } from "@/lib/mdx";

interface MDXRendererProps {
  source: string;
  vars?: Record<string, unknown>;
}

export default async function MDXRenderer({
  source,
  vars = {},
}: MDXRendererProps) {
  const content = await compileMdxContent(source, vars);

  return <div className="mdx-content">{content}</div>;
}
