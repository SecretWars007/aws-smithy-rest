"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteWalletUseCase = void 0;
class DeleteWalletUseCase {
    walletRepository;
    constructor(walletRepository) {
        this.walletRepository = walletRepository;
    }
    async execute(phoneNumber) {
        const wallet = await this.walletRepository.findByPhoneNumber(phoneNumber);
        if (!wallet) {
            throw new Error(`NOT_FOUND: La billetera con el número ${phoneNumber} no existe.`);
        }
        await this.walletRepository.delete(phoneNumber);
    }
}
exports.DeleteWalletUseCase = DeleteWalletUseCase;
