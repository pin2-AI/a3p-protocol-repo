// packages/protocol/src/schema.ts
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";

/**
 * Routing schema
 */
export const RoutingSchema = z.object({
  from: z.string().optional(),
  to: z.string().optional(),
});

/**
 * UAP Event schema
 */
export const UAPEventSchema = z.object({
  id: z.string().optional(),
  type: z.enum(["agent", "tool", "ui", "system"]),
  name: z.string().optional(),
  payload: z.record(z.any()).optional(),
  timestamp: z.string().optional(),
  routing: RoutingSchema.optional(),
});

/**
 * Export TypeScript type
 */
export type UAPEvent = z.infer<typeof UAPEventSchema>;

/**
 * Export JSON schema (used by Python runtime)
 */
export const UAPEventJsonSchema = zodToJsonSchema(UAPEventSchema, "UAPEvent");
