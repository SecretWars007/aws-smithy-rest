import express, { Express } from "express";
import { router } from "./routes";

export function createExpressApp(): Express {
  const app = express();

  // Middlewares
  app.use(express.json());

  // Middleware de logging de peticiones
  app.use((req, res, next) => {
    console.log(`[HTTP] ${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

  // Integrar rutas de la aplicación
  app.use(router);

  // Healthcheck de la aplicación
  app.get("/health", (req, res) => {
    res.status(200).json({ status: "UP", timestamp: new Date().toISOString() });
  });

  return app;
}
