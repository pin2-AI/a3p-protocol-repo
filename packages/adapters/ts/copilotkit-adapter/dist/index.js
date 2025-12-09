export class CopilotKitAdapter {
    constructor(copilot) {
        this.copilot = copilot;
    }
    onEvent(cb) {
        this.callback = cb;
    }
    async send(event) {
        this.callback?.({
            type: "ui",
            name: "response",
            payload: { content: "CopilotKitAdapter placeholder" }
        });
    }
}
