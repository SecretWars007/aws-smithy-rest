export class Wallet {
  constructor(
    public readonly phoneNumber: string,
    public name: string,
    public email: string,
    public balance: number,
    public readonly createdAt: Date = new Date()
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.phoneNumber || !/^\d{9}$/.test(this.phoneNumber)) {
      throw new Error("El número de teléfono debe ser de 9 dígitos numéricos.");
    }
    if (!this.name || this.name.trim().length < 2) {
      throw new Error("El nombre debe tener al menos 2 caracteres.");
    }
    if (!this.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      throw new Error("El formato del correo electrónico es inválido.");
    }
    if (this.balance < 0) {
      throw new Error("El saldo de la billetera no puede ser negativo.");
    }
  }

  public deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error("El monto a depositar debe ser mayor que cero.");
    }
    this.balance += amount;
  }

  public withdraw(amount: number): void {
    if (amount <= 0) {
      throw new Error("El monto a retirar debe ser mayor que cero.");
    }
    if (this.balance < amount) {
      throw new Error("Saldo insuficiente en la billetera.");
    }
    this.balance -= amount;
  }
}
