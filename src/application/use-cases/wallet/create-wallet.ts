import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";

export interface CreateWalletInput {
  phoneNumber: string;
  name: string;
  email: string;
  balance?: number;
}

export class CreateWalletUseCase {
  constructor(private readonly walletRepository: WalletRepository) {}

  public async execute(input: CreateWalletInput): Promise<Wallet> {
    const existingWallet = await this.walletRepository.findByPhoneNumber(input.phoneNumber);
    if (existingWallet) {
      throw new Error(`CONFLICT: La billetera con el número ${input.phoneNumber} ya existe.`);
    }

    const wallet = new Wallet(
      input.phoneNumber,
      input.name,
      input.email,
      input.balance ?? 0.0
    );

    return await this.walletRepository.create(wallet);
  }
}
