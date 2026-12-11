import { buildDesignSystemTokens } from "@/features/design-system/export";

export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(buildDesignSystemTokens(), null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
