"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionController = void 0;
class TransactionController {
    yapearUseCase;
    getTransactionUseCase;
    listTransactionsUseCase;
    constructor(yapearUseCase, getTransactionUseCase, listTransactionsUseCase) {
        this.yapearUseCase = yapearUseCase;
        this.getTransactionUseCase = getTransactionUseCase;
        this.listTransactionsUseCase = listTransactionsUseCase;
    }
    async yapear(req, res) {
        try {
            const { senderPhoneNumber, receiverPhoneNumber, amount, message } = req.body;
            const tx = await this.yapearUseCase.execute({
                senderPhoneNumber,
                receiverPhoneNumber,
                amount,
                message,
            });
            res.status(201).json({
                id: tx.id,
                senderPhoneNumber: tx.senderPhoneNumber,
                receiverPhoneNumber: tx.receiverPhoneNumber,
                amount: tx.amount,
                message: tx.message,
                createdAt: tx.createdAt.toISOString(),
            });
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    async get(req, res) {
        try {
            const { id } = req.params;
            const tx = await this.getTransactionUseCase.execute(id);
            res.status(200).json({
                id: tx.id,
                senderPhoneNumber: tx.senderPhoneNumber,
                receiverPhoneNumber: tx.receiverPhoneNumber,
                amount: tx.amount,
                message: tx.message,
                createdAt: tx.createdAt.toISOString(),
            });
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    async list(req, res) {
        try {
            const phoneNumber = req.query.phoneNumber;
            const transactions = await this.listTransactionsUseCase.execute(phoneNumber);
            const mappedList = transactions.map(tx => ({
                id: tx.id,
                senderPhoneNumber: tx.senderPhoneNumber,
                receiverPhoneNumber: tx.receiverPhoneNumber,
                amount: tx.amount,
                message: tx.message,
                createdAt: tx.createdAt.toISOString()
            }));
            res.status(200).json({ transactions: mappedList });
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    handleError(res, error) {
        const msg = error.message || "Error interno del servidor";
        if (msg.includes("NOT_FOUND:")) {
            res.status(404).json({ __type: "NotFoundError", message: msg.replace("NOT_FOUND: ", "") });
        }
        else if (msg.includes("INSUFFICIENT_FUNDS:")) {
            res.status(400).json({ __type: "InsufficientFundsError", message: msg.replace("INSUFFICIENT_FUNDS: ", "") });
        }
        else if (msg.includes("VALIDATION:") || error.name === "ValidationError" || msg.includes("El número") || msg.includes("El celular") || msg.includes("El monto")) {
            res.status(400).json({ __type: "ValidationError", message: msg.replace("VALIDATION: ", "") });
        }
        else {
            res.status(500).json({ message: msg });
        }
    }
}
exports.TransactionController = TransactionController;
