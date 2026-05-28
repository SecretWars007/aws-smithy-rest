import { Request, Response } from "express";
import { YapearUseCase } from "../../../application/use-cases/transaction/yapear";
import { GetTransactionUseCase } from "../../../application/use-cases/transaction/get-transaction";
import { ListTransactionsUseCase } from "../../../application/use-cases/transaction/list-transactions";
export declare class TransactionController {
    private readonly yapearUseCase;
    private readonly getTransactionUseCase;
    private readonly listTransactionsUseCase;
    constructor(yapearUseCase: YapearUseCase, getTransactionUseCase: GetTransactionUseCase, listTransactionsUseCase: ListTransactionsUseCase);
    yapear(req: Request, res: Response): Promise<void>;
    get(req: Request, res: Response): Promise<void>;
    list(req: Request, res: Response): Promise<void>;
    private handleError;
}
