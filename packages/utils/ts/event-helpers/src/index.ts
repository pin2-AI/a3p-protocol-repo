// packages/utils/event-helpers/src/index.ts
import { UAPEvent } from "@uap/protocol";

export function createEvent(partial: Partial<UAPEvent>): UAPEvent {
  return {
    id: partial.id || crypto.randomUUID(),
    type: partial.type || "system",
    name: partial.name,
    payload: partial.payload || {},
    timestamp: new Date().toISOString(),
    routing: partial.routing || {},
  };
}

export function cloneEvent(ev: UAPEvent): UAPEvent {
  return JSON.parse(JSON.stringify(ev));
}

export function withRouting(
  ev: UAPEvent,
  routing: { from?: string; to?: string }
): UAPEvent {
  return {
    ...ev,
    routing: {
      from: routing.from ?? ev.routing?.from,
      to: routing.to ?? ev.routing?.to,
    },
  };
}

export function isAgentEvent(ev: UAPEvent) {
  return ev.type === "agent";
}

export function isToolEvent(ev: UAPEvent) {
  return ev.type === "tool";
}

export function isUIEvent(ev: UAPEvent) {
  return ev.type === "ui";
}

export function isSystemEvent(ev: UAPEvent) {
  return ev.type === "system";
}
