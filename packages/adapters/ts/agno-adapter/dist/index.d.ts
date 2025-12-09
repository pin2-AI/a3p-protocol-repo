import { UAPAdapter } from '../../adapter-interface';
export declare class AgnoAdapter implements UAPAdapter {
    private agnoAgent;
    private callback;
    constructor(agnoAgent: any);
    onEvent(cb: any): void;
    send(event: any): Promise<void>;
}
