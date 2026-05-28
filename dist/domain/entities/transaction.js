"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transaction = void 0;
class Transaction {
    id;
    senderPhoneNumber;
    receiverPhoneNumber;
    amount;
    message;
    createdAt;
    constructor(id, senderPhoneNumber, receiverPhoneNumber, amount, message, createdAt = new Date()) {
        this.id = id;
        this.senderPhoneNumber = senderPhoneNumber;
        this.receiverPhoneNumber = receiverPhoneNumber;
        this.amount = amount;
        this.message = message;
        this.createdAt = createdAt;
        this.validate();
    }
    validate() {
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
exports.Transaction = Transaction;
