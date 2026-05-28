import { initializeDatabase } from "./infrastructure/database/postgres-connection";
import { createExpressApp } from "./infrastructure/http/express-server";
import { ENV } from "./infrastructure/config/environment";

async function main() {
  try {
    console.log("Iniciando microservicio de Yape...");

    // 1. Inicializar base de datos PostgreSQL condicionalmente
    const usePostgres = process.env.DB_TYPE === "postgres";
    if (usePostgres) {
      await initializeDatabase();
    } else {
      console.log("[Database] Saltando inicialización de PostgreSQL (Modo In-Memory activo).");
    }

    // 2. Crear y arrancar el servidor Express
    const app = createExpressApp();
    
    app.listen(ENV.PORT, () => {
      console.log(`Servidor de Yape ejecutándose localmente en http://localhost:${ENV.PORT}`);
      console.log(`Verifica el estado del servicio en http://localhost:${ENV.PORT}/health`);
    });

  } catch (error) {
    console.error("Fallo crítico al iniciar la aplicación:", error);
    process.exit(1);
  }
}

main();
