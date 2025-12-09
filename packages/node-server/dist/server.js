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
    app.get("/", (req, res) => {
        res.json({ status: "ok", message: "UAP Node Server running" });
    });
    const server = app.listen(port, () => {
        console.log(`🚀 UAP Node Server running at http://localhost:${port}`);
    });
    const wss = new WebSocketServer({ server, path: "/ws" });
    const clients = new Set();
    wss.on("connection", (socket, req) => {
        console.log("WS client connected:", req.url);
        clients.add(socket);
        socket.on("close", () => clients.delete(socket));
        socket.on("message", (raw) => {
            try {
                const event = JSON.parse(raw.toString());
                console.log("WS Event IN:", event);
                // Broadcast incoming event to all other clients
                for (const client of clients) {
                    if (client !== socket && client.readyState === 1) {
                        client.send(JSON.stringify(event));
                    }
                }
                // EventBus processing
                bus.receive(event, (replyEvent) => {
                    console.log("WS Event OUT:", replyEvent);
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
    });
    return {
        app,
        server,
        bus,
        agentManager,
        toolManager,
        port: server.address().port,
    };
}
