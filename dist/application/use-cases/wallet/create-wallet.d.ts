import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";
export interface CreateWalletInput {
    phoneNumber: string;
    name: string;
    email: string;
    balance?: number;
}
export declare class CreateWalletUseCase {
    private readonly walletRepository;
    constructor(walletRepository: WalletRepository);
    execute(input: CreateWalletInput): Promise<Wallet>;
}
