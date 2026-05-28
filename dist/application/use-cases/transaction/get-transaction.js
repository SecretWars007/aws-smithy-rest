"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetTransactionUseCase = void 0;
class GetTransactionUseCase {
    transactionRepository;
    constructor(transactionRepository) {
        this.transactionRepository = transactionRepository;
    }
    async execute(id) {
        const transaction = await this.transactionRepository.findById(id);
        if (!transaction) {
            throw new Error(`NOT_FOUND: La transacción con ID ${id} no existe.`);
        }
        return transaction;
    }
}
exports.GetTransactionUseCase = GetTransactionUseCase;
