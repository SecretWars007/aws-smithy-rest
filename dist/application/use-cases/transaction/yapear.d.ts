import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";
export interface YapearInput {
    senderPhoneNumber: string;
    receiverPhoneNumber: string;
    amount: number;
    message?: string;
}
export declare class YapearUseCase {
    private readonly transactionRepository;
    private readonly walletRepository;
    constructor(transactionRepository: TransactionRepository, walletRepository: WalletRepository);
    execute(input: YapearInput): Promise<Transaction>;
}
