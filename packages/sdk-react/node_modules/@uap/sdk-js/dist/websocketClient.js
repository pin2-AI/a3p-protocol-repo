// packages/sdk-js/src/websocketClient.ts
export class WebSocketClient {
    constructor(url) {
        this.messageHandlers = [];
        this.socket = new WebSocket(url);
        this.socket.onopen = () => {
            console.log("UAP WebSocket connected");
        };
        this.socket.onmessage = (ev) => {
            try {
                const data = JSON.parse(ev.data);
                this.messageHandlers.forEach((h) => h(data));
            }
            catch (err) {
                console.error("WS message parse error:", err);
            }
        };
        this.socket.onerror = (error) => {
            console.error("WebSocket error:", error);
        };
        this.socket.onclose = () => {
            console.warn("UAP WebSocket closed");
        };
    }
    /**
     * Register message handler
     */
    onMessage(handler) {
        this.messageHandlers.push(handler);
    }
    /**
     * Send raw JSON
     */
    send(data) {
        if (this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(data));
        }
        else {
            console.error("WebSocket not ready");
        }
    }
    close() {
        this.socket.close();
    }
}
