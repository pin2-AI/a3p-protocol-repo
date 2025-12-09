import { EventBus } from "./runtime/eventBus";
import { AgentManager } from "./runtime/agentManager";
import { ToolManager } from "./runtime/toolManager";
export declare function startServer({ port }: {
    port?: number | undefined;
}): Promise<{
    app: core.Express;
    server: any;
    bus: EventBus;
    agentManager: AgentManager;
    toolManager: ToolManager;
    port: any;
}>;
