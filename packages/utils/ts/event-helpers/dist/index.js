export function createEvent(partial) {
    return {
        id: partial.id || crypto.randomUUID(),
        type: partial.type || "system",
        name: partial.name,
        payload: partial.payload || {},
        timestamp: new Date().toISOString(),
        routing: partial.routing || {},
    };
}
export function cloneEvent(ev) {
    return JSON.parse(JSON.stringify(ev));
}
export function withRouting(ev, routing) {
    return {
        ...ev,
        routing: {
            from: routing.from ?? ev.routing?.from,
            to: routing.to ?? ev.routing?.to,
        },
    };
}
export function isAgentEvent(ev) {
    return ev.type === "agent";
}
export function isToolEvent(ev) {
    return ev.type === "tool";
}
export function isUIEvent(ev) {
    return ev.type === "ui";
}
export function isSystemEvent(ev) {
    return ev.type === "system";
}
