import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";

export class GetTransactionUseCase {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  public async execute(id: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findById(id);
    if (!transaction) {
      throw new Error(`NOT_FOUND: La transacción con ID ${id} no existe.`);
    }
    return transaction;
  }
}
