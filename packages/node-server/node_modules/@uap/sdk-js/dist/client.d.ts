import type { UAPEvent } from "@uap/protocol";
export declare class UAPClient {
    private ws;
    private subscribers;
    constructor(url: string);
    /**
     * Subscribe to incoming UAP events
     */
    onEvent(subscriber: (e: UAPEvent) => void): void;
    /**
     * Send UAP event
     */
    send(event: UAPEvent): void;
    close(): void;
}
