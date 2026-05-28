"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createExpressApp = createExpressApp;
const express_1 = __importDefault(require("express"));
const routes_1 = require("./routes");
function createExpressApp() {
    const app = (0, express_1.default)();
    // Middlewares
    app.use(express_1.default.json());
    // Middleware de logging de peticiones
    app.use((req, res, next) => {
        console.log(`[HTTP] ${new Date().toISOString()} - ${req.method} ${req.url}`);
        next();
    });
    // Integrar rutas de la aplicación
    app.use(routes_1.router);
    // Healthcheck de la aplicación
    app.get("/health", (req, res) => {
        res.status(200).json({ status: "UP", timestamp: new Date().toISOString() });
    });
    return app;
}
