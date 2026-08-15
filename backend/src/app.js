import express from "express"

export function buildApp() {
  const app = express();
  app.get("/health/live", (req, res) => { res.json({ status: "ok" }); });
  return app;
}


