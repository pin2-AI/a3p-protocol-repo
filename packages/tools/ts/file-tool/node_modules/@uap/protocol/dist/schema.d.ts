import { z } from "zod";
/**
 * Routing schema
 */
export declare const RoutingSchema: z.ZodObject<{
    from: z.ZodOptional<z.ZodString>;
    to: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    from?: string | undefined;
    to?: string | undefined;
}, {
    from?: string | undefined;
    to?: string | undefined;
}>;
/**
 * UAP Event schema
 */
export declare const UAPEventSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    type: z.ZodEnum<["agent", "tool", "ui", "system"]>;
    name: z.ZodOptional<z.ZodString>;
    payload: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    timestamp: z.ZodOptional<z.ZodString>;
    routing: z.ZodOptional<z.ZodObject<{
        from: z.ZodOptional<z.ZodString>;
        to: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        from?: string | undefined;
        to?: string | undefined;
    }, {
        from?: string | undefined;
        to?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    type: "agent" | "tool" | "ui" | "system";
    id?: string | undefined;
    name?: string | undefined;
    payload?: Record<string, any> | undefined;
    timestamp?: string | undefined;
    routing?: {
        from?: string | undefined;
        to?: string | undefined;
    } | undefined;
}, {
    type: "agent" | "tool" | "ui" | "system";
    id?: string | undefined;
    name?: string | undefined;
    payload?: Record<string, any> | undefined;
    timestamp?: string | undefined;
    routing?: {
        from?: string | undefined;
        to?: string | undefined;
    } | undefined;
}>;
/**
 * Export TypeScript type
 */
export type UAPEvent = z.infer<typeof UAPEventSchema>;
/**
 * Export JSON schema (used by Python runtime)
 */
export declare const UAPEventJsonSchema: import("zod-to-json-schema").JsonSchema7Type & {
    $schema?: string | undefined;
    definitions?: {
        [key: string]: import("zod-to-json-schema").JsonSchema7Type;
    } | undefined;
};
