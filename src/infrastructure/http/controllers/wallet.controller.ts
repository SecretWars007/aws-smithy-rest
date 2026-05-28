import { Request, Response } from "express";
import { CreateWalletUseCase } from "../../../application/use-cases/wallet/create-wallet";
import { GetWalletUseCase } from "../../../application/use-cases/wallet/get-wallet";
import { UpdateWalletUseCase } from "../../../application/use-cases/wallet/update-wallet";
import { DeleteWalletUseCase } from "../../../application/use-cases/wallet/delete-wallet";

export class WalletController {
  constructor(
    private readonly createWalletUseCase: CreateWalletUseCase,
    private readonly getWalletUseCase: GetWalletUseCase,
    private readonly updateWalletUseCase: UpdateWalletUseCase,
    private readonly deleteWalletUseCase: DeleteWalletUseCase
  ) {}

  public async create(req: Request, res: Response): Promise<void> {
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
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  public async get(req: Request, res: Response): Promise<void> {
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
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  public async update(req: Request, res: Response): Promise<void> {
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
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  public async delete(req: Request, res: Response): Promise<void> {
    try {
      const { phoneNumber } = req.params;
      await this.deleteWalletUseCase.execute(phoneNumber);

      res.status(204).send();
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  private handleError(res: Response, error: any): void {
    const msg = error.message || "Error interno del servidor";
    if (msg.includes("CONFLICT:")) {
      res.status(409).json({ __type: "ConflictError", message: msg.replace("CONFLICT: ", "") });
    } else if (msg.includes("NOT_FOUND:")) {
      res.status(404).json({ __type: "NotFoundError", message: msg.replace("NOT_FOUND: ", "") });
    } else if (msg.includes("VALIDATION:") || error.name === "ValidationError" || msg.includes("El número") || msg.includes("El nombre") || msg.includes("El formato")) {
      res.status(400).json({ __type: "ValidationError", message: msg.replace("VALIDATION: ", "") });
    } else {
      res.status(500).json({ message: msg });
    }
  }
}
