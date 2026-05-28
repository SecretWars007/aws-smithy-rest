"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListTransactionsUseCase = void 0;
class ListTransactionsUseCase {
    transactionRepository;
    constructor(transactionRepository) {
        this.transactionRepository = transactionRepository;
    }
    async execute(phoneNumber) {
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
exports.ListTransactionsUseCase = ListTransactionsUseCase;
