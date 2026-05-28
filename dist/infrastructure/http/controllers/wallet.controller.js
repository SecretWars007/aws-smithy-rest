"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletController = void 0;
class WalletController {
    createWalletUseCase;
    getWalletUseCase;
    updateWalletUseCase;
    deleteWalletUseCase;
    constructor(createWalletUseCase, getWalletUseCase, updateWalletUseCase, deleteWalletUseCase) {
        this.createWalletUseCase = createWalletUseCase;
        this.getWalletUseCase = getWalletUseCase;
        this.updateWalletUseCase = updateWalletUseCase;
        this.deleteWalletUseCase = deleteWalletUseCase;
    }
    async create(req, res) {
        try {
            const { phoneNumber, name, email, balance } = req.body;
            const wallet = await this.createWalletUseCase.execute({
                phoneNumber,
                name,
                email,
                balance,
            });
            res.status(201).json({
                phoneNumber: wallet.phoneNumber,
                name: wallet.name,
                email: wallet.email,
                balance: wallet.balance,
                createdAt: wallet.createdAt.toISOString(),
            });
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    async get(req, res) {
        try {
            const { phoneNumber } = req.params;
            const wallet = await this.getWalletUseCase.execute(phoneNumber);
            res.status(200).json({
                phoneNumber: wallet.phoneNumber,
                name: wallet.name,
                email: wallet.email,
                balance: wallet.balance,
                createdAt: wallet.createdAt.toISOString(),
            });
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    async update(req, res) {
        try {
            const { phoneNumber } = req.params;
            const { name, email } = req.body;
            const wallet = await this.updateWalletUseCase.execute({
                phoneNumber,
                name,
                email,
            });
            res.status(200).json({
                phoneNumber: wallet.phoneNumber,
                name: wallet.name,
                email: wallet.email,
                balance: wallet.balance,
                createdAt: wallet.createdAt.toISOString(),
            });
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    async delete(req, res) {
        try {
            const { phoneNumber } = req.params;
            await this.deleteWalletUseCase.execute(phoneNumber);
            res.status(204).send();
        }
        catch (error) {
            this.handleError(res, error);
        }
    }
    handleError(res, error) {
        const msg = error.message || "Error interno del servidor";
        if (msg.includes("CONFLICT:")) {
            res.status(409).json({ __type: "ConflictError", message: msg.replace("CONFLICT: ", "") });
        }
        else if (msg.includes("NOT_FOUND:")) {
            res.status(404).json({ __type: "NotFoundError", message: msg.replace("NOT_FOUND: ", "") });
        }
        else if (msg.includes("VALIDATION:") || error.name === "ValidationError" || msg.includes("El número") || msg.includes("El nombre") || msg.includes("El formato")) {
            res.status(400).json({ __type: "ValidationError", message: msg.replace("VALIDATION: ", "") });
        }
        else {
            res.status(500).json({ message: msg });
        }
    }
}
exports.WalletController = WalletController;
