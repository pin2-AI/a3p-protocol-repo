export class AgnoAdapter {
    constructor(agnoAgent) {
        this.agnoAgent = agnoAgent;
    }
    onEvent(cb) {
        this.callback = cb;
    }
    async send(event) {
        this.callback?.({
            type: "agent",
            name: "response",
            payload: { content: "AgnoAdapter placeholder" }
        });
    }
}
