// packages/tools/ts/search-tool/src/index.ts
import type { UAPEvent } from "@uap/protocol";

export async function searchTool(event: UAPEvent) {
  const q = event.payload?.query || "";
  return {
    query: q,
    results: [
      `Result A for "${q}"`,
      `Result B for "${q}"`,
      `Result C for "${q}"`
    ]
  };
}
