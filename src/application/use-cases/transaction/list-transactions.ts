import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";

export class ListTransactionsUseCase {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  public async execute(phoneNumber?: string): Promise<Transaction[]> {
    if (!phoneNumber) {
      throw new Error("VALIDATION: El parámetro phoneNumber es requerido para listar las transacciones.");
    }
    
    // Validar formato del celular
    if (!/^\d{9}$/.test(phoneNumber)) {
      throw new Error("VALIDATION: El número de teléfono debe ser de 9 dígitos.");
    }

    return await this.transactionRepository.findByPhoneNumber(phoneNumber);
  }
}
