import type { UAPEvent } from "@uap/protocol";
import type { UAPAdapter } from "../../adapter-interface";
export declare class AutogenAdapter implements UAPAdapter {
    private autogenAgent;
    private callback;
    constructor(autogenAgent: any);
    onEvent(cb: (event: UAPEvent) => void): void;
    send(event: UAPEvent): Promise<void>;
}
