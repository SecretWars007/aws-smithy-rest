"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateWalletUseCase = void 0;
const wallet_1 = require("../../../domain/entities/wallet");
class CreateWalletUseCase {
    walletRepository;
    constructor(walletRepository) {
        this.walletRepository = walletRepository;
    }
    async execute(input) {
        const existingWallet = await this.walletRepository.findByPhoneNumber(input.phoneNumber);
        if (existingWallet) {
            throw new Error(`CONFLICT: La billetera con el número ${input.phoneNumber} ya existe.`);
        }
        const wallet = new wallet_1.Wallet(input.phoneNumber, input.name, input.email, input.balance ?? 0.0);
        return await this.walletRepository.create(wallet);
    }
}
exports.CreateWalletUseCase = CreateWalletUseCase;
