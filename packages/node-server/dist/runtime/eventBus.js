export class EventBus {
    constructor() {
        this.listeners = [];
    }
    /**
     * Called when server receives an event from any connected client.
     */
    receive(event, reply) {
        const wrapped = { ...event, id: event.id || crypto.randomUUID() };
        this.listeners.forEach((l) => l(wrapped));
        // reply handler (for immediate responses)
        wrapped.reply = reply;
    }
    /**
     * Internal agents/tools register listeners here.
     */
    on(listener) {
        this.listeners.push(listener);
    }
    /**
     * Allows an agent or tool to emit an event back.
     */
    emit(event) {
        this.listeners.forEach((l) => l(event));
    }
}
