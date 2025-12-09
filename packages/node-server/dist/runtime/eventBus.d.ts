export declare class EventBus {
    private listeners;
    /**
     * Called when server receives an event from any connected client.
     */
    receive(event: any, reply: (event: any) => void): void;
    /**
     * Internal agents/tools register listeners here.
     */
    on(listener: (event: any) => void): void;
    /**
     * Allows an agent or tool to emit an event back.
     */
    emit(event: any): void;
}
