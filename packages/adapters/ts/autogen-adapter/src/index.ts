import type { UAPEvent } from "@uap/protocol";
import type { UAPAdapter } from "../../adapter-interface";

export class AutogenAdapter implements UAPAdapter {
  private callback: ((e: UAPEvent) => void) | null = null;

  constructor(private autogenAgent: any) {}

  onEvent(cb: (event: UAPEvent) => void) {
    this.callback = cb;
  }

  async send(event: UAPEvent) {
    const response: UAPEvent = {
      type: "agent",
      name: "response",
      payload: { content: "AutogenAdapter placeholder" }
    };
    this.callback?.(response);
  }
}
