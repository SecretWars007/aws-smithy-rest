import { WalletRepository } from "../../../domain/repositories/wallet.repository";
export declare class DeleteWalletUseCase {
    private readonly walletRepository;
    constructor(walletRepository: WalletRepository);
    execute(phoneNumber: string): Promise<void>;
}
