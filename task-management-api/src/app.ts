import express, { Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { config } from "./config";
import routes from "./routes";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";

export const createApp = (): Application => {
  const app = express();

  // Middleware
  app.use(
    cors({
      origin: config.cors.origin,
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // Request logging in development
  if (config.nodeEnv === "development") {
    app.use((req, _res, next) => {
      console.log(`${req.method} ${req.path}`);
      next();
    });
  }

  // API Routes
  app.use("/api", routes);

  // Root endpoint
  app.get("/", (_req, res) => {
    res.json({
      success: true,
      message: "Task Management API",
      version: "1.0.0",
      endpoints: {
        auth: {
          register: "POST /api/auth/register",
          login: "POST /api/auth/login",
          refresh: "POST /api/auth/refresh",
          logout: "POST /api/auth/logout",
        },
        tasks: {
          getAll: "GET /api/tasks",
          create: "POST /api/tasks",
          getById: "GET /api/tasks/:id",
          update: "PATCH /api/tasks/:id",
          delete: "DELETE /api/tasks/:id",
          toggle: "POST /api/tasks/:id/toggle",
        },
      },
    });
  });

  // Error handlers (must be last)
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
