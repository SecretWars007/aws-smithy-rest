import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";

export class GetWalletUseCase {
  constructor(private readonly walletRepository: WalletRepository) {}

  public async execute(phoneNumber: string): Promise<Wallet> {
    const wallet = await this.walletRepository.findByPhoneNumber(phoneNumber);
    if (!wallet) {
      throw new Error(`NOT_FOUND: La billetera con el número ${phoneNumber} no existe.`);
    }
    return wallet;
  }
}
