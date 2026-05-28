import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";

export interface UpdateWalletInput {
  phoneNumber: string;
  name?: string;
  email?: string;
}

export class UpdateWalletUseCase {
  constructor(private readonly walletRepository: WalletRepository) {}

  public async execute(input: UpdateWalletInput): Promise<Wallet> {
    const wallet = await this.walletRepository.findByPhoneNumber(input.phoneNumber);
    if (!wallet) {
      throw new Error(`NOT_FOUND: La billetera con el número ${input.phoneNumber} no existe.`);
    }

    // Crear una instancia de Wallet con los datos actualizados para ejecutar las reglas de validación
    const updatedWallet = new Wallet(
      wallet.phoneNumber,
      input.name ?? wallet.name,
      input.email ?? wallet.email,
      wallet.balance,
      wallet.createdAt
    );

    return await this.walletRepository.update(updatedWallet);
  }
}
