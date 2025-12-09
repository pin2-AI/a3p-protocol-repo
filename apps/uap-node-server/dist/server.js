import express from "express";
import { WebSocketServer } from "ws";
import { EventBus } from "./runtime/eventBus.js";
import { AgentManager } from "./runtime/agentManager.js";
import { ToolManager } from "./runtime/toolManager.js";
export async function startServer({ port = 3001 }) {
    const app = express();
    const bus = new EventBus();
    const agentManager = new AgentManager(bus);
    const toolManager = new ToolManager(bus);
    app.use(express.json());
    // HTTP health check
    app.get("/", (req, res) => {
        res.json({ status: "ok", message: "UAP Node Server running" });
    });
    const server = app.listen(port, () => {
        console.log(`🚀 UAP Node Server running at http://localhost:${port}`);
    });
    // WebSocket for UI, agents, tools
    const wss = new WebSocketServer({ server, path: "/ws" });
    // wss.on("connection", (socket) => {
    //   console.log("New WebSocket client connected");
    //   socket.on("message", (raw) => {
    //     try {console.log("+++++",raw)
    //       const event = JSON.parse(raw.toString());
    //       console.log("....",event)
    //       bus.receive(event, (replyEvent) => {
    //         socket.send(JSON.stringify(replyEvent));
    //       });
    //     } catch (err) {
    //       console.error("Invalid WS message", err);
    //     }
    //   });
    // });
    const clients = new Set();
    wss.on("connection", (socket, req) => {
        console.log("WS client connected:", req.url);
        clients.add(socket);
        socket.on("close", () => clients.delete(socket));
        socket.on("message", (raw) => {
            try {
                const event = JSON.parse(raw.toString());
                console.log("WS Event IN:", event);
                // FIRST: Broadcast incoming event to all OTHER clients
                for (const client of clients) {
                    if (client !== socket && client.readyState === 1) {
                        client.send(JSON.stringify(event)); // Send original event
                    }
                }
                // SECOND: Process through EventBus for internal handlers
                bus.receive(event, (replyEvent) => {
                    console.log("WS Event OUT:", replyEvent);
                    // Broadcast replies to all clients
                    for (const client of clients) {
                        if (client.readyState === 1) {
                            client.send(JSON.stringify(replyEvent));
                        }
                    }
                });
            }
            catch (err) {
                console.error("WS parse error:", err);
            }
        });
        // socket.on("message", (raw) => {
        //   try {
        //     const event = JSON.parse(raw.toString());
        //     console.log("WS Event IN:", event);
        //     bus.receive(event, (replyEvent) => {
        //       console.log("WS Event OUT:", replyEvent);
        //       // Route to correct client based on routing
        //       for (const client of clients) {
        //         if (client !== socket && client.readyState === 1) {
        //           client.send(JSON.stringify(replyEvent));
        //         }
        //       }
        //     });
        //   } catch (err) {
        //     console.error("WS parse error:", err);
        //   }
        // });
    });
    return { app, server, bus, agentManager, toolManager };
}
