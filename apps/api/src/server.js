import { existsSync } from "node:fs";
import { createApp } from "./app.js";

// Settings come from environment variables. In development they can live in apps/api/.env.
if (existsSync(".env")) process.loadEnvFile();

const port = Number(process.env.PORT ?? 4000);
const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

const app = createApp({ webOrigin });

app.listen(port, (err) => {
  if (err) {
    console.error(`Could not start the API: ${err.message}`);
    process.exit(1);
  }
  console.log(`API listening on http://localhost:${port}`);
});
