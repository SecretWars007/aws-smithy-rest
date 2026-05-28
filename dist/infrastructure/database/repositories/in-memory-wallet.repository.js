"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryWalletRepository = void 0;
const wallet_1 = require("../../../domain/entities/wallet");
class InMemoryWalletRepository {
    static wallets = new Map();
    async create(wallet) {
        InMemoryWalletRepository.wallets.set(wallet.phoneNumber, wallet);
        return wallet;
    }
    async findByPhoneNumber(phoneNumber) {
        const wallet = InMemoryWalletRepository.wallets.get(phoneNumber);
        if (!wallet)
            return null;
        // Retornar una copia para simular el comportamiento de desacoplamiento de la base de datos
        return new wallet_1.Wallet(wallet.phoneNumber, wallet.name, wallet.email, wallet.balance, wallet.createdAt);
    }
    async update(wallet) {
        InMemoryWalletRepository.wallets.set(wallet.phoneNumber, wallet);
        return wallet;
    }
    async delete(phoneNumber) {
        InMemoryWalletRepository.wallets.delete(phoneNumber);
    }
    // Método auxiliar para limpiar la base de datos en memoria durante pruebas
    static clear() {
        InMemoryWalletRepository.wallets.clear();
    }
}
exports.InMemoryWalletRepository = InMemoryWalletRepository;
