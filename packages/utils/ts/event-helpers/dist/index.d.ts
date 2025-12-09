import { UAPEvent } from "@uap/protocol";
export declare function createEvent(partial: Partial<UAPEvent>): UAPEvent;
export declare function cloneEvent(ev: UAPEvent): UAPEvent;
export declare function withRouting(ev: UAPEvent, routing: {
    from?: string;
    to?: string;
}): UAPEvent;
export declare function isAgentEvent(ev: UAPEvent): boolean;
export declare function isToolEvent(ev: UAPEvent): boolean;
export declare function isUIEvent(ev: UAPEvent): boolean;
export declare function isSystemEvent(ev: UAPEvent): boolean;
