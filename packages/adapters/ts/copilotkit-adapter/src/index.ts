import {UAPAdapter} from '../../adapter-interface'

export class CopilotKitAdapter implements UAPAdapter {
  private callback: any;

  constructor(private copilot: any) {}

  onEvent(cb: any) {
    this.callback = cb;
  }

  async send(event: any) {
    this.callback?.({
      type: "ui",
      name: "response",
      payload: { content: "CopilotKitAdapter placeholder" }
    });
  }
}
