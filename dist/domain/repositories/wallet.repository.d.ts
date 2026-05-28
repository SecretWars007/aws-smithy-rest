import { Wallet } from "../entities/wallet";
export interface WalletRepository {
    create(wallet: Wallet): Promise<Wallet>;
    findByPhoneNumber(phoneNumber: string): Promise<Wallet | null>;
    update(wallet: Wallet): Promise<Wallet>;
    delete(phoneNumber: string): Promise<void>;
}
