"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
// Repositorios PostgreSQL
const postgres_wallet_repository_1 = require("../database/repositories/postgres-wallet.repository");
const postgres_transaction_repository_1 = require("../database/repositories/postgres-transaction.repository");
// Repositorios In-Memory
const in_memory_wallet_repository_1 = require("../database/repositories/in-memory-wallet.repository");
const in_memory_transaction_repository_1 = require("../database/repositories/in-memory-transaction.repository");
// Casos de Uso
const create_wallet_1 = require("../../application/use-cases/wallet/create-wallet");
const get_wallet_1 = require("../../application/use-cases/wallet/get-wallet");
const update_wallet_1 = require("../../application/use-cases/wallet/update-wallet");
const delete_wallet_1 = require("../../application/use-cases/wallet/delete-wallet");
const yapear_1 = require("../../application/use-cases/transaction/yapear");
const get_transaction_1 = require("../../application/use-cases/transaction/get-transaction");
const list_transactions_1 = require("../../application/use-cases/transaction/list-transactions");
// Controladores
const wallet_controller_1 = require("./controllers/wallet.controller");
const transaction_controller_1 = require("./controllers/transaction.controller");
const router = (0, express_1.Router)();
exports.router = router;
// 1. Determinar qué motor de base de datos usar según variables de entorno (In-Memory por defecto)
const usePostgres = process.env.DB_TYPE === "postgres";
console.log(`[Config] Utilizando repositorio de base de datos: ${usePostgres ? "PostgreSQL (Producción)" : "In-Memory (Desarrollo local rápido)"}`);
const walletRepository = usePostgres
    ? new postgres_wallet_repository_1.PostgresWalletRepository()
    : new in_memory_wallet_repository_1.InMemoryWalletRepository();
const transactionRepository = usePostgres
    ? new postgres_transaction_repository_1.PostgresTransactionRepository()
    : new in_memory_transaction_repository_1.InMemoryTransactionRepository();
// 2. Inyección de dependencias en los casos de uso
const createWalletUseCase = new create_wallet_1.CreateWalletUseCase(walletRepository);
const getWalletUseCase = new get_wallet_1.GetWalletUseCase(walletRepository);
const updateWalletUseCase = new update_wallet_1.UpdateWalletUseCase(walletRepository);
const deleteWalletUseCase = new delete_wallet_1.DeleteWalletUseCase(walletRepository);
const yapearUseCase = new yapear_1.YapearUseCase(transactionRepository, walletRepository);
const getTransactionUseCase = new get_transaction_1.GetTransactionUseCase(transactionRepository);
const listTransactionsUseCase = new list_transactions_1.ListTransactionsUseCase(transactionRepository);
// 3. Inicializar controladores
const walletController = new wallet_controller_1.WalletController(createWalletUseCase, getWalletUseCase, updateWalletUseCase, deleteWalletUseCase);
const transactionController = new transaction_controller_1.TransactionController(yapearUseCase, getTransactionUseCase, listTransactionsUseCase);
// --- Rutas del recurso Wallet ---
router.post("/wallets", (req, res) => walletController.create(req, res));
router.get("/wallets/:phoneNumber", (req, res) => walletController.get(req, res));
router.put("/wallets/:phoneNumber", (req, res) => walletController.update(req, res));
router.delete("/wallets/:phoneNumber", (req, res) => walletController.delete(req, res));
// --- Rutas del recurso Transaction ---
router.post("/transactions", (req, res) => transactionController.yapear(req, res));
router.get("/transactions/:id", (req, res) => transactionController.get(req, res));
router.get("/transactions", (req, res) => transactionController.list(req, res));
