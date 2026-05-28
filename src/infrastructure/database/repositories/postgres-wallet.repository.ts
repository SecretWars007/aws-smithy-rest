import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";
import { pgPool } from "../postgres-connection";

export class PostgresWalletRepository implements WalletRepository {
  public async create(wallet: Wallet): Promise<Wallet> {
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

    const result = await pgPool.query(query, values);
    return this.mapToDomain(result.rows[0]);
  }

  public async findByPhoneNumber(phoneNumber: string): Promise<Wallet | null> {
    const query = `
      SELECT phone_number, name, email, balance, created_at
      FROM wallets
      WHERE phone_number = $1;
    `;
    const result = await pgPool.query(query, [phoneNumber]);

    if (result.rows.length === 0) {
      return null;
    }

    return this.mapToDomain(result.rows[0]);
  }

  public async update(wallet: Wallet): Promise<Wallet> {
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

    const result = await pgPool.query(query, values);
    if (result.rows.length === 0) {
      throw new Error(`La billetera con el número ${wallet.phoneNumber} no existe.`);
    }

    return this.mapToDomain(result.rows[0]);
  }

  public async delete(phoneNumber: string): Promise<void> {
    const query = `
      DELETE FROM wallets
      WHERE phone_number = $1;
    `;
    await pgPool.query(query, [phoneNumber]);
  }

  private mapToDomain(row: any): Wallet {
    return new Wallet(
      row.phone_number,
      row.name,
      row.email,
      parseFloat(row.balance),
      new Date(row.created_at)
    );
  }
}
