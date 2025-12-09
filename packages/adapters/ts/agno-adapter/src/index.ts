import {UAPAdapter} from '../../adapter-interface'
export class AgnoAdapter implements UAPAdapter {
  private callback: any;

  constructor(private agnoAgent: any) {}

  onEvent(cb: any) {
    this.callback = cb;
  }

  async send(event: any) {
    this.callback?.({
      type: "agent",
      name: "response",
      payload: { content: "AgnoAdapter placeholder" }
    });
  }
}
