// packages/tools/ts/file-tool/src/index.ts
import fs from "fs/promises";
import type { UAPEvent } from "@uap/protocol";

export async function fileReadTool(event: UAPEvent) {
  const path = event.payload?.path;
  if (!path) {
    return { error: "No path provided" };
  }

  try {
    const content = await fs.readFile(path, "utf8");
    return { content };
  } catch (e) {
    return { error: e };
  }
}

export async function fileWriteTool(event: UAPEvent) {
  const path = event.payload?.path;
  const data = event.payload?.data;

  if (!path || data === undefined) {
    return { error: "Invalid payload" };
  }

  try {
    await fs.writeFile(path, data, "utf8");
    return { success: true };
  } catch (e) {
    return { error: e };
  }
}
