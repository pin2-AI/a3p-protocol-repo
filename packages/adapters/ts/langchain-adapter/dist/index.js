export class LangChainAdapter {
    constructor(agent) {
        this.agent = agent;
        this.callback = null;
        // agent will be a LangChain model/chain passed by user
    }
    onEvent(cb) {
        this.callback = cb;
    }
    async send(event) {
        // minimal placeholder implementation
        const response = {
            type: "agent",
            name: "response",
            payload: { content: "LangChainAdapter placeholder" }
        };
        this.callback?.(response);
    }
}
