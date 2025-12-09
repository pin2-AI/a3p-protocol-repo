import { EventBus } from "./eventBus";
export declare class AgentManager {
    private bus;
    private agents;
    constructor(bus: EventBus);
    registerAgent(id: string, handler: (event: any) => Promise<any>): void;
    private handleEvent;
}
