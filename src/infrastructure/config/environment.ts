import * as dotenv from "dotenv";
import * as path from "path";

// Cargar variables de entorno
dotenv.config();

export const ENV = {
  PORT: parseInt(process.env.PORT || "3000", 10),
  DB: {
    HOST: process.env.DB_HOST || "localhost",
    PORT: parseInt(process.env.DB_PORT || "5432", 10),
    USER: process.env.DB_USER || "postgres",
    PASSWORD: process.env.DB_PASSWORD || "postgres",
    NAME: process.env.DB_NAME || "yape_db",
  }
};
