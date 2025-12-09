#!/usr/bin/env node
import { startServer } from "./server.js";
async function main() {
    const port = process.env.UAP_PORT ? Number(process.env.UAP_PORT) : 3001;
    console.log(`Starting UAP Node Server on port ${port}...`);
    try {
        await startServer({ port });
        console.log(`UAP Node Server is running.`);
    }
    catch (err) {
        console.error("Failed to start UAP server:", err);
        process.exit(1);
    }
}
main();
