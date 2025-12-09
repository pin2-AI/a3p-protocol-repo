import { EventBus } from "./eventBus";

export class ToolManager {
  private tools = new Map<string, (payload: any) => Promise<any>>();

  constructor(private bus: EventBus) {
    bus.on((event) => this.handleEvent(event));
  }

  registerTool(name: string, fn: (payload: any) => Promise<any>) {
    this.tools.set(name, fn);
    console.log(`Tool registered: ${name}`);
  }

  private async handleEvent(event: any) {
    if (event.type !== "tool" || !event.name) return;

    const tool = this.tools.get(event.name);
    if (!tool) return;

    const result = await tool(event.payload);

    if (event.reply) {
      event.reply({
        type: "tool.result",
        name: event.name,
        payload: result
      });
    }
  }
}
