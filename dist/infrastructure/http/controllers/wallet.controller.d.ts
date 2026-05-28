import { Request, Response } from "express";
import { CreateWalletUseCase } from "../../../application/use-cases/wallet/create-wallet";
import { GetWalletUseCase } from "../../../application/use-cases/wallet/get-wallet";
import { UpdateWalletUseCase } from "../../../application/use-cases/wallet/update-wallet";
import { DeleteWalletUseCase } from "../../../application/use-cases/wallet/delete-wallet";
export declare class WalletController {
    private readonly createWalletUseCase;
    private readonly getWalletUseCase;
    private readonly updateWalletUseCase;
    private readonly deleteWalletUseCase;
    constructor(createWalletUseCase: CreateWalletUseCase, getWalletUseCase: GetWalletUseCase, updateWalletUseCase: UpdateWalletUseCase, deleteWalletUseCase: DeleteWalletUseCase);
    create(req: Request, res: Response): Promise<void>;
    get(req: Request, res: Response): Promise<void>;
    update(req: Request, res: Response): Promise<void>;
    delete(req: Request, res: Response): Promise<void>;
    private handleError;
}
