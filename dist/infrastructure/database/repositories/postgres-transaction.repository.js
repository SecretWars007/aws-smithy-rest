"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostgresTransactionRepository = void 0;
const transaction_1 = require("../../../domain/entities/transaction");
const postgres_connection_1 = require("../postgres-connection");
class PostgresTransactionRepository {
    async createTransfer(transaction) {
        const client = await postgres_connection_1.pgPool.connect();
        try {
            // 1. Iniciar la transacción SQL
            await client.query("BEGIN");
            // 2. Bloquear y obtener los saldos actuales del emisor con FOR UPDATE para evitar concurrencia
            const senderRes = await client.query("SELECT balance FROM wallets WHERE phone_number = $1 FOR UPDATE;", [transaction.senderPhoneNumber]);
            if (senderRes.rows.length === 0) {
                throw new Error(`Billetera emisora ${transaction.senderPhoneNumber} no encontrada durante la transferencia.`);
            }
            const senderBalance = parseFloat(senderRes.rows[0].balance);
            // Re-verificar fondos en la base de datos (seguridad transaccional)
            if (senderBalance < transaction.amount) {
                throw new Error("INSUFFICIENT_FUNDS: Fondos insuficientes en el momento de procesar el pago.");
            }
            // 3. Bloquear y obtener el receptor para evitar interbloqueos y asegurar consistencia
            const receiverRes = await client.query("SELECT balance FROM wallets WHERE phone_number = $1 FOR UPDATE;", [transaction.receiverPhoneNumber]);
            if (receiverRes.rows.length === 0) {
                throw new Error(`Billetera receptora ${transaction.receiverPhoneNumber} no encontrada durante la transferencia.`);
            }
            // 4. Descontar saldo al emisor
            await client.query("UPDATE wallets SET balance = balance - $1 WHERE phone_number = $2;", [transaction.amount, transaction.senderPhoneNumber]);
            // 5. Incrementar saldo al receptor
            await client.query("UPDATE wallets SET balance = balance + $1 WHERE phone_number = $2;", [transaction.amount, transaction.receiverPhoneNumber]);
            // 6. Registrar la transacción
            const insertQuery = `
        INSERT INTO transactions (id, sender_phone_number, receiver_phone_number, amount, message, created_at)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, sender_phone_number, receiver_phone_number, amount, message, created_at;
      `;
            const values = [
                transaction.id,
                transaction.senderPhoneNumber,
                transaction.receiverPhoneNumber,
                transaction.amount,
                transaction.message,
                transaction.createdAt,
            ];
            const result = await client.query(insertQuery, values);
            // 7. Confirmar la transacción (COMMIT)
            await client.query("COMMIT");
            return this.mapToDomain(result.rows[0]);
        }
        catch (error) {
            // Revertir cambios en caso de error
            await client.query("ROLLBACK");
            throw error;
        }
        finally {
            client.release();
        }
    }
    async findById(id) {
        const query = `
      SELECT id, sender_phone_number, receiver_phone_number, amount, message, created_at
      FROM transactions
      WHERE id = $1;
    `;
        const result = await postgres_connection_1.pgPool.query(query, [id]);
        if (result.rows.length === 0) {
            return null;
        }
        return this.mapToDomain(result.rows[0]);
    }
    async findByPhoneNumber(phoneNumber) {
        const query = `
      SELECT id, sender_phone_number, receiver_phone_number, amount, message, created_at
      FROM transactions
      WHERE sender_phone_number = $1 OR receiver_phone_number = $1
      ORDER BY created_at DESC;
    `;
        const result = await postgres_connection_1.pgPool.query(query, [phoneNumber]);
        return result.rows.map((row) => this.mapToDomain(row));
    }
    mapToDomain(row) {
        return new transaction_1.Transaction(row.id, row.sender_phone_number, row.receiver_phone_number, parseFloat(row.amount), row.message || undefined, new Date(row.created_at));
    }
}
exports.PostgresTransactionRepository = PostgresTransactionRepository;
