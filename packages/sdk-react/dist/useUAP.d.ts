import type { UAPEvent } from "@uap/protocol";
export declare function useUAP(url?: string): {
    connected: boolean;
    messages: {
        type: "agent" | "tool" | "ui" | "system";
        id?: string | undefined;
        name?: string | undefined;
        payload?: Record<string, any> | undefined;
        timestamp?: string | undefined;
        routing?: {
            from?: string | undefined;
            to?: string | undefined;
        } | undefined;
    }[];
    sendEvent: (event: UAPEvent) => void;
};
