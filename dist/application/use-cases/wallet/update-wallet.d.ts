import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";
export interface UpdateWalletInput {
    phoneNumber: string;
    name?: string;
    email?: string;
}
export declare class UpdateWalletUseCase {
    private readonly walletRepository;
    constructor(walletRepository: WalletRepository);
    execute(input: UpdateWalletInput): Promise<Wallet>;
}
