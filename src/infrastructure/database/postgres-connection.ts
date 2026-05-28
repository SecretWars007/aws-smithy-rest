import { Pool } from "pg";
import { ENV } from "../config/environment";

export const pgPool = new Pool({
  host: ENV.DB.HOST,
  port: ENV.DB.PORT,
  user: ENV.DB.USER,
  password: ENV.DB.PASSWORD,
  database: ENV.DB.NAME,
  max: 20, // Máximo número de clientes en el pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export async function initializeDatabase(): Promise<void> {
  const client = await pgPool.connect();
  try {
    // 1. Crear tabla de Billeteras
    await client.query(`
      CREATE TABLE IF NOT EXISTS wallets (
        phone_number VARCHAR(9) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        balance DECIMAL(12, 2) NOT NULL DEFAULT 0.00 CHECK (balance >= 0),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // 2. Crear tabla de Transacciones (Yapeos)
    await client.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id UUID PRIMARY KEY,
        sender_phone_number VARCHAR(9) NOT NULL REFERENCES wallets(phone_number) ON DELETE CASCADE,
        receiver_phone_number VARCHAR(9) NOT NULL REFERENCES wallets(phone_number) ON DELETE CASCADE,
        amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
        message VARCHAR(255),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    console.log("Base de datos inicializada correctamente (tablas de Yape creadas).");
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error);
    throw error;
  } finally {
    client.release();
  }
}
