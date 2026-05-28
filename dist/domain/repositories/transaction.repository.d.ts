import { Transaction } from "../entities/transaction";
export interface TransactionRepository {
    createTransfer(transaction: Transaction): Promise<Transaction>;
    findById(id: string): Promise<Transaction | null>;
    findByPhoneNumber(phoneNumber: string): Promise<Transaction[]>;
}
