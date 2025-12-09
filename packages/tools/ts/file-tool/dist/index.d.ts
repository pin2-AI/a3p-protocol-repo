import type { UAPEvent } from "@uap/protocol";
export declare function fileReadTool(event: UAPEvent): Promise<{
    content: string;
    error?: undefined;
} | {
    error: unknown;
    content?: undefined;
}>;
export declare function fileWriteTool(event: UAPEvent): Promise<{
    success: boolean;
    error?: undefined;
} | {
    error: unknown;
    success?: undefined;
}>;
