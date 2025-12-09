// packages/sdk-js/src/client.ts
import type { UAPEvent } from "@uap/protocol";
import { UAPEventSchema } from "@uap/protocol";
import { WebSocketClient } from "./websocketClient";

export class UAPClient {
  private ws: WebSocketClient;
  private subscribers: ((event: UAPEvent) => void)[] = [];

  constructor(url: string) {
    this.ws = new WebSocketClient(url);

    // forward WS events to SDK subscribers
    this.ws.onMessage((event) => {
      try {
        const parsed = UAPEventSchema.parse(event);
        this.subscribers.forEach((s) => s(parsed));
      } catch (err) {
        console.error("Invalid event received:", err);
      }
    });
  }

  /**
   * Subscribe to incoming UAP events
   */
  onEvent(subscriber: (e: UAPEvent) => void) {
    this.subscribers.push(subscriber);
  }

  /**
   * Send UAP event
   */
  send(event: UAPEvent) {
    try {
      // validate before sending
      UAPEventSchema.parse(event);
      this.ws.send(event);
    } catch (err) {
      console.error("Invalid event sent:", err);
    }
  }

  close() {
    this.ws.close();
  }
}
