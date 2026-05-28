import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";
export declare class InMemoryTransactionRepository implements TransactionRepository {
    private static transactions;
    private readonly walletRepository;
    createTransfer(transaction: Transaction): Promise<Transaction>;
    findById(id: string): Promise<Transaction | null>;
    findByPhoneNumber(phoneNumber: string): Promise<Transaction[]>;
    static clear(): void;
}
