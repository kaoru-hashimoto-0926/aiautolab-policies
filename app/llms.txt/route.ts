import { buildLlmsTxt } from "../site-facts";

export const dynamic = "force-static";

/** /llms.txt（AI 向けのサイト概要。data.ts から生成） */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
