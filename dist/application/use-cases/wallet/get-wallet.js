"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetWalletUseCase = void 0;
class GetWalletUseCase {
    walletRepository;
    constructor(walletRepository) {
        this.walletRepository = walletRepository;
    }
    async execute(phoneNumber) {
        const wallet = await this.walletRepository.findByPhoneNumber(phoneNumber);
        if (!wallet) {
            throw new Error(`NOT_FOUND: La billetera con el número ${phoneNumber} no existe.`);
        }
        return wallet;
    }
}
exports.GetWalletUseCase = GetWalletUseCase;
