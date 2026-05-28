import { WalletRepository } from "../../../domain/repositories/wallet.repository";

export class DeleteWalletUseCase {
  constructor(private readonly walletRepository: WalletRepository) {}

  public async execute(phoneNumber: string): Promise<void> {
    const wallet = await this.walletRepository.findByPhoneNumber(phoneNumber);
    if (!wallet) {
      throw new Error(`NOT_FOUND: La billetera con el número ${phoneNumber} no existe.`);
    }

    await this.walletRepository.delete(phoneNumber);
  }
}
