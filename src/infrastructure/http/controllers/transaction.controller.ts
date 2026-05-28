import { Request, Response } from "express";
import { YapearUseCase } from "../../../application/use-cases/transaction/yapear";
import { GetTransactionUseCase } from "../../../application/use-cases/transaction/get-transaction";
import { ListTransactionsUseCase } from "../../../application/use-cases/transaction/list-transactions";

export class TransactionController {
  constructor(
    private readonly yapearUseCase: YapearUseCase,
    private readonly getTransactionUseCase: GetTransactionUseCase,
    private readonly listTransactionsUseCase: ListTransactionsUseCase
  ) {}

  public async yapear(req: Request, res: Response): Promise<void> {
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
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  public async get(req: Request, res: Response): Promise<void> {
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
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  public async list(req: Request, res: Response): Promise<void> {
    try {
      const phoneNumber = req.query.phoneNumber as string;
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
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  private handleError(res: Response, error: any): void {
    const msg = error.message || "Error interno del servidor";
    if (msg.includes("NOT_FOUND:")) {
      res.status(404).json({ __type: "NotFoundError", message: msg.replace("NOT_FOUND: ", "") });
    } else if (msg.includes("INSUFFICIENT_FUNDS:")) {
      res.status(400).json({ __type: "InsufficientFundsError", message: msg.replace("INSUFFICIENT_FUNDS: ", "") });
    } else if (msg.includes("VALIDATION:") || error.name === "ValidationError" || msg.includes("El número") || msg.includes("El celular") || msg.includes("El monto")) {
      res.status(400).json({ __type: "ValidationError", message: msg.replace("VALIDATION: ", "") });
    } else {
      res.status(500).json({ message: msg });
    }
  }
}
