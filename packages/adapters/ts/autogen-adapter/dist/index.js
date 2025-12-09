export class AutogenAdapter {
    constructor(autogenAgent) {
        this.autogenAgent = autogenAgent;
        this.callback = null;
    }
    onEvent(cb) {
        this.callback = cb;
    }
    async send(event) {
        const response = {
            type: "agent",
            name: "response",
            payload: { content: "AutogenAdapter placeholder" }
        };
        this.callback?.(response);
    }
}
