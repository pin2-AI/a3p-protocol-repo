// packages/adapters/ts/langchain-adapter/src/index.ts
import type { UAPEvent } from "@uap/protocol";
import type { UAPAdapter } from "../../adapter-interface";

export class LangChainAdapter implements UAPAdapter {
  private callback: ((e: UAPEvent) => void) | null = null;

  constructor(private agent: any) {
    // agent will be a LangChain model/chain passed by user
  }

  onEvent(cb: (event: UAPEvent) => void) {
    this.callback = cb;
  }

  async send(event: UAPEvent) {
    // minimal placeholder implementation
    const response:UAPEvent = {
      type: "agent",
      name: "response",
      payload: { content: "LangChainAdapter placeholder" }
    };
    this.callback?.(response);
  }
}
