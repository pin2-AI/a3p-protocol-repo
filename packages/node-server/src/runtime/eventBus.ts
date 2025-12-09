export class EventBus {
  private listeners: ((event: any) => void)[] = [];

  /**
   * Called when server receives an event from any connected client.
   */
  receive(event: any, reply: (event: any) => void) {
    const wrapped = { ...event, id: event.id || crypto.randomUUID() };
    this.listeners.forEach((l) => l(wrapped));

    // reply handler (for immediate responses)
    wrapped.reply = reply;
  }

  /**
   * Internal agents/tools register listeners here.
   */
  on(listener: (event: any) => void) {
    this.listeners.push(listener);
  }

  /**
   * Allows an agent or tool to emit an event back.
   */
  emit(event: any) {
    this.listeners.forEach((l) => l(event));
  }
}
