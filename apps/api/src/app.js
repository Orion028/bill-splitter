import cors from "cors";
import express from "express";

export function createApp({ webOrigin }) {
  const app = express();

  // Middleware runs in order, before the routes below.
  // Let pages from our frontend read responses, and allow cookies for login later.
  app.use(cors({ origin: webOrigin, credentials: true }));
  // Turn JSON request bodies into req.body.
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // No route matched.
  app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  // Express recognises an error handler by its four arguments.
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    // Only show messages that are safe for the client, such as "invalid JSON".
    res.status(status).json({ error: err.expose ? err.message : "Something went wrong" });
  });

  return app;
}
