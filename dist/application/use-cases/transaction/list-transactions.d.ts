import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";
export declare class ListTransactionsUseCase {
    private readonly transactionRepository;
    constructor(transactionRepository: TransactionRepository);
    execute(phoneNumber?: string): Promise<Transaction[]>;
}
