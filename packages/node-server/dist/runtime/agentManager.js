export class AgentManager {
    constructor(bus) {
        this.bus = bus;
        this.agents = new Map();
        bus.on((event) => this.handleEvent(event));
    }
    registerAgent(id, handler) {
        this.agents.set(id, handler);
        console.log(`Agent registered: ${id}`);
    }
    async handleEvent(event) {
        const target = event?.routing?.to;
        if (!target || !this.agents.has(target))
            return;
        const agent = this.agents.get(target);
        const response = await agent(event);
        if (event.reply && response) {
            event.reply(response);
        }
    }
}
