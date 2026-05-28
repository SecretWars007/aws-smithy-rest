import { Transaction } from "../../../domain/entities/transaction";
import { TransactionRepository } from "../../../domain/repositories/transaction.repository";
import { InMemoryWalletRepository } from "./in-memory-wallet.repository";

export class InMemoryTransactionRepository implements TransactionRepository {
  private static transactions: Transaction[] = [];
  private readonly walletRepository = new InMemoryWalletRepository();

  public async createTransfer(transaction: Transaction): Promise<Transaction> {
    const sender = await this.walletRepository.findByPhoneNumber(transaction.senderPhoneNumber);
    const receiver = await this.walletRepository.findByPhoneNumber(transaction.receiverPhoneNumber);

    if (!sender || !receiver) {
      throw new Error("Billetera emisora o receptora no encontrada durante la transferencia.");
    }

    if (sender.balance < transaction.amount) {
      throw new Error("INSUFFICIENT_FUNDS: Saldo insuficiente.");
    }

    // Efectuar débito y crédito
    sender.withdraw(transaction.amount);
    receiver.deposit(transaction.amount);

    // Persistir saldos actualizados
    await this.walletRepository.update(sender);
    await this.walletRepository.update(receiver);

    InMemoryTransactionRepository.transactions.push(transaction);
    return transaction;
  }

  public async findById(id: string): Promise<Transaction | null> {
    const tx = InMemoryTransactionRepository.transactions.find(t => t.id === id);
    if (!tx) return null;
    return tx;
  }

  public async findByPhoneNumber(phoneNumber: string): Promise<Transaction[]> {
    return InMemoryTransactionRepository.transactions.filter(
      t => t.senderPhoneNumber === phoneNumber || t.receiverPhoneNumber === phoneNumber
    );
  }

  public static clear(): void {
    InMemoryTransactionRepository.transactions = [];
  }
}
