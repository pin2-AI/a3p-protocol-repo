// // src/hooks/useUapClient.ts
// import { useEffect, useRef, useState, useCallback } from "react";

// export type UAPEvent = {
//   id?: string;
//   type: string; // "agent" | "tool" | "ui" | "system"
//   name?: string;
//   payload?: Record<string, any>;
//   timestamp?: string;
//   routing?: { from?: string; to?: string };
// };

// export function useUapClient(url = "ws://localhost:3001") {
//   const wsRef = useRef<WebSocket | null>(null);
//   const [connected, setConnected] = useState(false);
//   const [messages, setMessages] = useState<UAPEvent[]>([]);
//   const [lastError, setLastError] = useState<string | null>(null);

//   // connect
//   useEffect(() => {
//     const ws = new WebSocket(url);
//     wsRef.current = ws;

//     ws.onopen = () => {
//       setConnected(true);
//       setLastError(null);
//       // optional: announce presence
//       const hello: UAPEvent = {
//         type: "system",
//         name: "hello",
//         payload: { message: "uap-demo-ui connected" },
//         timestamp: new Date().toISOString(),
//       };
//       ws.send(JSON.stringify(hello));
//     };

//     ws.onmessage = (ev) => {
//       try {
//         const event = JSON.parse(ev.data) as UAPEvent;
//         // Append to local message list
//         setMessages((s) => [...s, event]);
//       } catch (err) {
//         console.error("Invalid event from server", err);
//       }
//     };

//     ws.onclose = () => {
//       setConnected(false);
//       wsRef.current = null;
//     };

//     ws.onerror = (err) => {
//       console.error("WebSocket error", err);
//       setLastError("WebSocket error - see console");
//     };

//     return () => {
//       if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
//         wsRef.current.close();
//       }
//     };
//   }, [url]);

//   const sendEvent = useCallback((event: UAPEvent) => {
//     if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
//       setLastError("Socket not connected");
//       return false;
//     }
//     try {
//       wsRef.current.send(JSON.stringify(event));
//       // locally echo outgoing event (optional)
//       setMessages((s) => [...s, { ...event, timestamp: new Date().toISOString() }]);
//       return true;
//     } catch (err) {
//       console.error("Failed to send event", err);
//       setLastError("Failed to send event");
//       return false;
//     }
//   }, []);

//   const clearMessages = useCallback(() => setMessages([]), []);

//   return {
//     connected,
//     messages,
//     lastError,
//     sendEvent,
//     clearMessages,
//   };
// }
// // export type { UAPEvent } from "@uap/protocol";
// import { useEffect, useRef } from "react";
// import {type UAPEvent } from "@uap/protocol"; // already exists

// export const useUapClient = (onEvent: (event: UAPEvent) => void) => {
//   const wsRef = useRef<WebSocket | null>(null);

//   useEffect(() => {
//     const ws = new WebSocket("ws://localhost:3001/ws");
//     wsRef.current = ws;

//     ws.onopen = () => console.log("UAP WS connected");
//     ws.onclose = () => console.log("UAP WS disconnected");

//     ws.onmessage = (msg) => {
//       try {
//         console.log(msg,"+++")
//         const data = JSON.parse(msg.data);
//         onEvent(data);
//       } catch (err) {
//         console.error("Failed to parse WS message", err);
//       }
//     };

//     return () => ws.close();
//   }, [onEvent]);

//   const send = (event: UAPEvent) => {
//     console.log(event,'211111111')
//     wsRef.current?.send(JSON.stringify(event));
//   };

//   return { send };
// };
// apps/uap-demo-ui/src/hooks/useUapClient.ts
import { useEffect, useRef, useState } from "react";
import type { UAPEvent } from "@uap/protocol";

export const useUapClient = (onEvent: (event: UAPEvent) => void) => {
  const wsRef = useRef<WebSocket | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3001/ws");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("[UI] WS connected");
      setReady(true);
    };

    ws.onclose = () => {
      console.log("[UI] WS disconnected");
      setReady(false);
    };

    ws.onerror = (err) => {
      console.error("[UI] WS error", err);
    };

    ws.onmessage = (msg) => {
      console.log("[UI] WS message from server:", msg.data);
      try {
        const data = JSON.parse(msg.data as string);
        onEvent(data);
      } catch (e) {
        console.error("[UI] Failed to parse server message", e);
      }
    };

    return () => {
      ws.close();
    };
  }, [onEvent]);

  const send = (event: UAPEvent) => {
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      console.warn("[UI] Tried to send but WS not ready", event);
      return;
    }
    console.log("[UI] Sending event to server:", event);
    wsRef.current.send(JSON.stringify(event));
    console.log("[UI] already send event to server:", event);

  };

  return { send, ready };
};
