import { UAPEventSchema } from "@uap/protocol";
import { WebSocketClient } from "./websocketClient";
export class UAPClient {
    constructor(url) {
        this.subscribers = [];
        this.ws = new WebSocketClient(url);
        // forward WS events to SDK subscribers
        this.ws.onMessage((event) => {
            try {
                const parsed = UAPEventSchema.parse(event);
                this.subscribers.forEach((s) => s(parsed));
            }
            catch (err) {
                console.error("Invalid event received:", err);
            }
        });
    }
    /**
     * Subscribe to incoming UAP events
     */
    onEvent(subscriber) {
        this.subscribers.push(subscriber);
    }
    /**
     * Send UAP event
     */
    send(event) {
        try {
            // validate before sending
            UAPEventSchema.parse(event);
            this.ws.send(event);
        }
        catch (err) {
            console.error("Invalid event sent:", err);
        }
    }
    close() {
        this.ws.close();
    }
}
