import express from "express";
import { createServer } from "http";
import { setupVite, serveStatic, log } from "./vite";

// Serves the built site. All content is rendered into the HTML at build time
// (scripts/prerender.mjs), so there is no API.
const app = express();
const server = createServer(app);

(async () => {
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // Bind to all interfaces in production (required by Railway/Render/most PaaS);
  // default to localhost-only for a quieter local dev experience.
  const host =
    process.env.HOST ||
    (app.get("env") === "development" ? "127.0.0.1" : "0.0.0.0");
  const port = Number(process.env.PORT || 5000);
  server.listen({ port, host }, () => {
    log(`serving on port ${port} at http://${host}:${port}`);
  });
})();
