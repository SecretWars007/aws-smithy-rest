import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";
export declare class PostgresWalletRepository implements WalletRepository {
    create(wallet: Wallet): Promise<Wallet>;
    findByPhoneNumber(phoneNumber: string): Promise<Wallet | null>;
    update(wallet: Wallet): Promise<Wallet>;
    delete(phoneNumber: string): Promise<void>;
    private mapToDomain;
}
