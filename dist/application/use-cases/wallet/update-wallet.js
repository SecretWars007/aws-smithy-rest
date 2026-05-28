"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateWalletUseCase = void 0;
const wallet_1 = require("../../../domain/entities/wallet");
class UpdateWalletUseCase {
    walletRepository;
    constructor(walletRepository) {
        this.walletRepository = walletRepository;
    }
    async execute(input) {
        const wallet = await this.walletRepository.findByPhoneNumber(input.phoneNumber);
        if (!wallet) {
            throw new Error(`NOT_FOUND: La billetera con el número ${input.phoneNumber} no existe.`);
        }
        // Crear una instancia de Wallet con los datos actualizados para ejecutar las reglas de validación
        const updatedWallet = new wallet_1.Wallet(wallet.phoneNumber, input.name ?? wallet.name, input.email ?? wallet.email, wallet.balance, wallet.createdAt);
        return await this.walletRepository.update(updatedWallet);
    }
}
exports.UpdateWalletUseCase = UpdateWalletUseCase;
