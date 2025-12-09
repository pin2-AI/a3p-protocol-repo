import { EventBus } from "./eventBus";
export declare class ToolManager {
    private bus;
    private tools;
    constructor(bus: EventBus);
    registerTool(name: string, fn: (payload: any) => Promise<any>): void;
    private handleEvent;
}
