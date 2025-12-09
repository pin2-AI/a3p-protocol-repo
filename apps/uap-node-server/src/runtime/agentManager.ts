import { EventBus } from "./eventBus";

export class AgentManager {
  private agents = new Map<string, any>();

  constructor(private bus: EventBus) {
    bus.on((event) => this.handleEvent(event));
  }

  registerAgent(id: string, handler: (event: any) => Promise<any>) {
    this.agents.set(id, handler);
    console.log(`Agent registered: ${id}`);
  }

  private async handleEvent(event: any) {
    const target = event?.routing?.to;
    if (!target || !this.agents.has(target)) return;

    const agent = this.agents.get(target);

    const response = await agent(event);

    if (event.reply && response) {
      event.reply(response);
    }
  }
}
