"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const postgres_connection_1 = require("./infrastructure/database/postgres-connection");
const express_server_1 = require("./infrastructure/http/express-server");
const environment_1 = require("./infrastructure/config/environment");
async function main() {
    try {
        console.log("Iniciando microservicio de Yape...");
        // 1. Inicializar base de datos PostgreSQL condicionalmente
        const usePostgres = process.env.DB_TYPE === "postgres";
        if (usePostgres) {
            await (0, postgres_connection_1.initializeDatabase)();
        }
        else {
            console.log("[Database] Saltando inicialización de PostgreSQL (Modo In-Memory activo).");
        }
        // 2. Crear y arrancar el servidor Express
        const app = (0, express_server_1.createExpressApp)();
        app.listen(environment_1.ENV.PORT, () => {
            console.log(`Servidor de Yape ejecutándose localmente en http://localhost:${environment_1.ENV.PORT}`);
            console.log(`Verifica el estado del servicio en http://localhost:${environment_1.ENV.PORT}/health`);
        });
    }
    catch (error) {
        console.error("Fallo crítico al iniciar la aplicación:", error);
        process.exit(1);
    }
}
main();
