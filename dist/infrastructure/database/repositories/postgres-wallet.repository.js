"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostgresWalletRepository = void 0;
const wallet_1 = require("../../../domain/entities/wallet");
const postgres_connection_1 = require("../postgres-connection");
class PostgresWalletRepository {
    async create(wallet) {
        const query = `
      INSERT INTO wallets (phone_number, name, email, balance, created_at)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING phone_number, name, email, balance, created_at;
    `;
        const values = [
            wallet.phoneNumber,
            wallet.name,
            wallet.email,
            wallet.balance,
            wallet.createdAt,
        ];
        const result = await postgres_connection_1.pgPool.query(query, values);
        return this.mapToDomain(result.rows[0]);
    }
    async findByPhoneNumber(phoneNumber) {
        const query = `
      SELECT phone_number, name, email, balance, created_at
      FROM wallets
      WHERE phone_number = $1;
    `;
        const result = await postgres_connection_1.pgPool.query(query, [phoneNumber]);
        if (result.rows.length === 0) {
            return null;
        }
        return this.mapToDomain(result.rows[0]);
    }
    async update(wallet) {
        const query = `
      UPDATE wallets
      SET name = $1, email = $2, balance = $3
      WHERE phone_number = $4
      RETURNING phone_number, name, email, balance, created_at;
    `;
        const values = [
            wallet.name,
            wallet.email,
            wallet.balance,
            wallet.phoneNumber,
        ];
        const result = await postgres_connection_1.pgPool.query(query, values);
        if (result.rows.length === 0) {
            throw new Error(`La billetera con el número ${wallet.phoneNumber} no existe.`);
        }
        return this.mapToDomain(result.rows[0]);
    }
    async delete(phoneNumber) {
        const query = `
      DELETE FROM wallets
      WHERE phone_number = $1;
    `;
        await postgres_connection_1.pgPool.query(query, [phoneNumber]);
    }
    mapToDomain(row) {
        return new wallet_1.Wallet(row.phone_number, row.name, row.email, parseFloat(row.balance), new Date(row.created_at));
    }
}
exports.PostgresWalletRepository = PostgresWalletRepository;
