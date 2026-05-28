export class Transaction {
  constructor(
    public readonly id: string,
    public readonly senderPhoneNumber: string,
    public readonly receiverPhoneNumber: string,
    public readonly amount: number,
    public readonly message: string | undefined,
    public readonly createdAt: Date = new Date()
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.id) {
      throw new Error("El ID de la transacción es obligatorio.");
    }
    if (!this.senderPhoneNumber || !/^\d{9}$/.test(this.senderPhoneNumber)) {
      throw new Error("El celular del emisor debe tener 9 dígitos.");
    }
    if (!this.receiverPhoneNumber || !/^\d{9}$/.test(this.receiverPhoneNumber)) {
      throw new Error("El celular del receptor debe tener 9 dígitos.");
    }
    if (this.senderPhoneNumber === this.receiverPhoneNumber) {
      throw new Error("No puedes enviarte un yapeo a ti mismo.");
    }
    if (this.amount <= 0) {
      throw new Error("El monto de la transacción debe ser mayor que cero.");
    }
  }
}
