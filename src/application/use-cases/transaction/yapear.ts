import { randomUUID } from "crypto";
import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";

export interface YapearInput {
  senderPhoneNumber: string;
  receiverPhoneNumber: string;
  amount: number;
  message?: string;
}

export class YapearUseCase {
  constructor(
    private readonly transactionRepository: TransactionRepository,
    private readonly walletRepository: WalletRepository
  ) {}

  public async execute(input: YapearInput): Promise<Transaction> {
    // 1. Validar existencia del emisor
    const sender = await this.walletRepository.findByPhoneNumber(input.senderPhoneNumber);
    if (!sender) {
      throw new Error(`NOT_FOUND: La billetera emisora ${input.senderPhoneNumber} no existe.`);
    }

    // 2. Validar existencia del receptor
    const receiver = await this.walletRepository.findByPhoneNumber(input.receiverPhoneNumber);
    if (!receiver) {
      throw new Error(`NOT_FOUND: La billetera receptora ${input.receiverPhoneNumber} no existe.`);
    }

    // 3. Validar fondos del emisor
    if (sender.balance < input.amount) {
      throw new Error(`INSUFFICIENT_FUNDS: Saldo insuficiente. Saldo actual: S/. ${sender.balance.toFixed(2)}.`);
    }

    // 4. Crear la entidad de transacción (incluye validaciones de dominio básicas)
    const transactionId = randomUUID();
    const transaction = new Transaction(
      transactionId,
      input.senderPhoneNumber,
      input.receiverPhoneNumber,
      input.amount,
      input.message
    );

    // 5. Persistir la transferencia en la base de datos (con transacciones ACID)
    return await this.transactionRepository.createTransfer(transaction);
  }
}
