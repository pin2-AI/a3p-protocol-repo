// packages/sdk-js/src/react/useUAP.ts
import { useEffect, useRef, useState } from "react";
import { UAPClient } from "@uap/sdk-js";
import type { UAPEvent } from "@uap/protocol";

export function useUAP(url = "ws://localhost:3001") {
  const clientRef = useRef<UAPClient | null>(null);
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState<UAPEvent[]>([]);

  useEffect(() => {
    const client = new UAPClient(url);
    clientRef.current = client;

    // Track incoming events
    client.onEvent((ev) => {
      setMessages((prev:UAPEvent[]) => [...prev, ev]);
    });

    // track connection state (very simple)
    setTimeout(() => setConnected(true), 300);

    return () => {
      client.close();
      setConnected(false);
    };
  }, [url]);

  const sendEvent = (event: UAPEvent) => {
    clientRef.current?.send(event);
  };

  return {
    connected,
    messages,
    sendEvent,
  };
}
