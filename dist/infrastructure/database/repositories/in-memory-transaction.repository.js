"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryTransactionRepository = void 0;
const in_memory_wallet_repository_1 = require("./in-memory-wallet.repository");
class InMemoryTransactionRepository {
    static transactions = [];
    walletRepository = new in_memory_wallet_repository_1.InMemoryWalletRepository();
    async createTransfer(transaction) {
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
    async findById(id) {
        const tx = InMemoryTransactionRepository.transactions.find(t => t.id === id);
        if (!tx)
            return null;
        return tx;
    }
    async findByPhoneNumber(phoneNumber) {
        return InMemoryTransactionRepository.transactions.filter(t => t.senderPhoneNumber === phoneNumber || t.receiverPhoneNumber === phoneNumber);
    }
    static clear() {
        InMemoryTransactionRepository.transactions = [];
    }
}
exports.InMemoryTransactionRepository = InMemoryTransactionRepository;
