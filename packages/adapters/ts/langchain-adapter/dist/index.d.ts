import type { UAPEvent } from "@uap/protocol";
import type { UAPAdapter } from "../../adapter-interface";
export declare class LangChainAdapter implements UAPAdapter {
    private agent;
    private callback;
    constructor(agent: any);
    onEvent(cb: (event: UAPEvent) => void): void;
    send(event: UAPEvent): Promise<void>;
}
