import type { UAPEvent } from "@uap/protocol";
export declare function searchTool(event: UAPEvent): Promise<{
    query: any;
    results: string[];
}>;
