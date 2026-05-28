import { Wallet } from "../../../domain/entities/wallet";
import { WalletRepository } from "../../../domain/repositories/wallet.repository";

export class InMemoryWalletRepository implements WalletRepository {
  private static wallets: Map<string, Wallet> = new Map();

  public async create(wallet: Wallet): Promise<Wallet> {
    InMemoryWalletRepository.wallets.set(wallet.phoneNumber, wallet);
    return wallet;
  }

  public async findByPhoneNumber(phoneNumber: string): Promise<Wallet | null> {
    const wallet = InMemoryWalletRepository.wallets.get(phoneNumber);
    if (!wallet) return null;
    
    // Retornar una copia para simular el comportamiento de desacoplamiento de la base de datos
    return new Wallet(
      wallet.phoneNumber,
      wallet.name,
      wallet.email,
      wallet.balance,
      wallet.createdAt
    );
  }

  public async update(wallet: Wallet): Promise<Wallet> {
    InMemoryWalletRepository.wallets.set(wallet.phoneNumber, wallet);
    return wallet;
  }

  public async delete(phoneNumber: string): Promise<void> {
    InMemoryWalletRepository.wallets.delete(phoneNumber);
  }

  // Método auxiliar para limpiar la base de datos en memoria durante pruebas
  public static clear(): void {
    InMemoryWalletRepository.wallets.clear();
  }
}
