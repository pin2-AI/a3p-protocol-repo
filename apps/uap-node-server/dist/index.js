import { startServer } from "./server.js";
async function main() {
    await startServer({ port: 3001 });
}
main();
