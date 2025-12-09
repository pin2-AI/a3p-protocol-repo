// packages/adapters/ts/adapter-interface.d.ts
import type { UAPEvent } from "@uap/protocol";

export interface UAPAdapter {
  send(event: UAPEvent): Promise<void>;
  onEvent(callback: (event: UAPEvent) => void): void;
}
