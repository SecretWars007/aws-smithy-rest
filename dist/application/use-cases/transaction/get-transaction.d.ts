import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";
export declare class GetTransactionUseCase {
    private readonly transactionRepository;
    constructor(transactionRepository: TransactionRepository);
    execute(id: string): Promise<Transaction>;
}
