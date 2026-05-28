"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.YapearUseCase = void 0;
const crypto_1 = require("crypto");
const transaction_1 = require("../../../domain/entities/transaction");
class YapearUseCase {
    transactionRepository;
    walletRepository;
    constructor(transactionRepository, walletRepository) {
        this.transactionRepository = transactionRepository;
        this.walletRepository = walletRepository;
    }
    async execute(input) {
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
        const transactionId = (0, crypto_1.randomUUID)();
        const transaction = new transaction_1.Transaction(transactionId, input.senderPhoneNumber, input.receiverPhoneNumber, input.amount, input.message);
        // 5. Persistir la transferencia en la base de datos (con transacciones ACID)
        return await this.transactionRepository.createTransfer(transaction);
    }
}
exports.YapearUseCase = YapearUseCase;
