export class ToolManager {
    constructor(bus) {
        this.bus = bus;
        this.tools = new Map();
        bus.on((event) => this.handleEvent(event));
    }
    registerTool(name, fn) {
        this.tools.set(name, fn);
        console.log(`Tool registered: ${name}`);
    }
    async handleEvent(event) {
        if (event.type !== "tool" || !event.name)
            return;
        const tool = this.tools.get(event.name);
        if (!tool)
            return;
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
