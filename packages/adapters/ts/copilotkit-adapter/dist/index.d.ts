import { UAPAdapter } from '../../adapter-interface';
export declare class CopilotKitAdapter implements UAPAdapter {
    private copilot;
    private callback;
    constructor(copilot: any);
    onEvent(cb: any): void;
    send(event: any): Promise<void>;
}
