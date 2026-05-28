import { Router } from "express";
import { WalletRepository } from "../../domain/repositories/wallet.repository";
import { TransactionRepository } from "../../domain/repositories/transaction.repository";

// Repositorios PostgreSQL
import { PostgresWalletRepository } from "../database/repositories/postgres-wallet.repository";
import { PostgresTransactionRepository } from "../database/repositories/postgres-transaction.repository";

// Repositorios In-Memory
import { InMemoryWalletRepository } from "../database/repositories/in-memory-wallet.repository";
import { InMemoryTransactionRepository } from "../database/repositories/in-memory-transaction.repository";

// Casos de Uso
import { CreateWalletUseCase } from "../../application/use-cases/wallet/create-wallet";
import { GetWalletUseCase } from "../../application/use-cases/wallet/get-wallet";
import { UpdateWalletUseCase } from "../../application/use-cases/wallet/update-wallet";
import { DeleteWalletUseCase } from "../../application/use-cases/wallet/delete-wallet";
import { YapearUseCase } from "../../application/use-cases/transaction/yapear";
import { GetTransactionUseCase } from "../../application/use-cases/transaction/get-transaction";
import { ListTransactionsUseCase } from "../../application/use-cases/transaction/list-transactions";

// Controladores
import { WalletController } from "./controllers/wallet.controller";
import { TransactionController } from "./controllers/transaction.controller";

const router = Router();

// 1. Determinar qué motor de base de datos usar según variables de entorno (In-Memory por defecto)
const usePostgres = process.env.DB_TYPE === "postgres";
console.log(`[Config] Utilizando repositorio de base de datos: ${usePostgres ? "PostgreSQL (Producción)" : "In-Memory (Desarrollo local rápido)"}`);

const walletRepository: WalletRepository = usePostgres 
  ? new PostgresWalletRepository() 
  : new InMemoryWalletRepository();

const transactionRepository: TransactionRepository = usePostgres
  ? new PostgresTransactionRepository()
  : new InMemoryTransactionRepository();

// 2. Inyección de dependencias en los casos de uso
const createWalletUseCase = new CreateWalletUseCase(walletRepository);
const getWalletUseCase = new GetWalletUseCase(walletRepository);
const updateWalletUseCase = new UpdateWalletUseCase(walletRepository);
const deleteWalletUseCase = new DeleteWalletUseCase(walletRepository);

const yapearUseCase = new YapearUseCase(transactionRepository, walletRepository);
const getTransactionUseCase = new GetTransactionUseCase(transactionRepository);
const listTransactionsUseCase = new ListTransactionsUseCase(transactionRepository);

// 3. Inicializar controladores
const walletController = new WalletController(
  createWalletUseCase,
  getWalletUseCase,
  updateWalletUseCase,
  deleteWalletUseCase
);

const transactionController = new TransactionController(
  yapearUseCase,
  getTransactionUseCase,
  listTransactionsUseCase
);

// --- Rutas del recurso Wallet ---
router.post("/wallets", (req, res) => walletController.create(req, res));
router.get("/wallets/:phoneNumber", (req, res) => walletController.get(req, res));
router.put("/wallets/:phoneNumber", (req, res) => walletController.update(req, res));
router.delete("/wallets/:phoneNumber", (req, res) => walletController.delete(req, res));

// --- Rutas del recurso Transaction ---
router.post("/transactions", (req, res) => transactionController.yapear(req, res));
router.get("/transactions/:id", (req, res) => transactionController.get(req, res));
router.get("/transactions", (req, res) => transactionController.list(req, res));

export { router };
