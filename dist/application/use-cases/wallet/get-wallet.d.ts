import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";
export declare class GetWalletUseCase {
    private readonly walletRepository;
    constructor(walletRepository: WalletRepository);
    execute(phoneNumber: string): Promise<Wallet>;
}
