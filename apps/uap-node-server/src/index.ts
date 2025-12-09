import { startServer } from "./server";

async function main() {
  await startServer({ port: 3001 });
}

main();
