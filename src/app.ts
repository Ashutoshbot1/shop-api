import express from "express";
import healthRouter from "./routes/health.routes.js";

const app = express();

// ROUTES
app.use("/health", healthRouter);

export default app;
