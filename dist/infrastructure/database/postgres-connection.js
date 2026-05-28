"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pgPool = void 0;
exports.initializeDatabase = initializeDatabase;
const pg_1 = require("pg");
const environment_1 = require("../config/environment");
exports.pgPool = new pg_1.Pool({
    host: environment_1.ENV.DB.HOST,
    port: environment_1.ENV.DB.PORT,
    user: environment_1.ENV.DB.USER,
    password: environment_1.ENV.DB.PASSWORD,
    database: environment_1.ENV.DB.NAME,
    max: 20, // Máximo número de clientes en el pool
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});
async function initializeDatabase() {
    const client = await exports.pgPool.connect();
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
    }
    catch (error) {
        console.error("Error al inicializar la base de datos:", error);
        throw error;
    }
    finally {
        client.release();
    }
}
