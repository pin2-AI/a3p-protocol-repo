export declare class WebSocketClient {
    private socket;
    private messageHandlers;
    constructor(url: string);
    /**
     * Register message handler
     */
    onMessage(handler: (msg: any) => void): void;
    /**
     * Send raw JSON
     */
    send(data: any): void;
    close(): void;
}
