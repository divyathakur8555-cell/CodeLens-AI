import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import { env } from "./config/env.js";
import { pool } from "./db.js";

import authRoutes from "./routes/auth.js";
import reviewRoutes from "./routes/reviews.js";

import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

import logger from "./utils/logger.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.clientOrigin,
    credentials: true,
  }),
);

app.use(
  express.json({
    limit: "1mb",
  }),
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  }),
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// Health check.
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      success: true,
      message: "AI Code Review API is running.",
      database: "connected",
    });
  } catch (error) {
    logger.error("Database health check failed", {
      message: error.message,
    });

    res.status(503).json({
      success: false,
      message: "Database connection failed.",
    });
  }
});

// API routes.
app.use("/api/auth", authRoutes);
app.use("/api/reviews", reviewRoutes);

// Handle unknown routes and errors.
app.use(notFoundHandler);
app.use(errorHandler);

const server = app.listen(env.port, () => {
  logger.info("Server started", {
    port: env.port,
    environment: env.nodeEnv,
  });
});

async function shutdown(signal) {
  logger.info("Shutting down server", { signal });

  server.close(async () => {
    try {
      await pool.end();
      process.exit(0);
    } catch (error) {
      logger.error("Shutdown failed", {
        message: error.message,
      });
      process.exit(1);
    }
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

export default app;
