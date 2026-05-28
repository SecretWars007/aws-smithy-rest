$version: "2.0"

namespace com.yape.service

use aws.protocols#restJson1

/// Servicio principal para la billetera móvil Yape del BCP.
@restJson1
service YapeService {
    version: "2026-05-28"
    resources: [
        Wallet
        Transaction
    ]
}

/// Recurso Billetera (Wallet) asociado al número de teléfono.
resource Wallet {
    identifiers: {
        phoneNumber: String
    }
    create: CreateWallet
    read: GetWallet
    update: UpdateWallet
    delete: DeleteWallet
}

/// Recurso Transacción (Yapeo) de envío de dinero.
resource Transaction {
    identifiers: {
        id: String
    }
    create: Yapear
    read: GetTransaction
    list: ListTransactions
}

// --- OPERACIONES DE WALLET (BILLETERA) ---

@readonly
@http(method: "GET", uri: "/wallets/{phoneNumber}", code: 200)
operation GetWallet {
    input: GetWalletInput
    output: GetWalletOutput
    errors: [
        NotFoundError
        ValidationError
    ]
}

structure GetWalletInput {
    @required
    @httpLabel
    phoneNumber: String
}

structure GetWalletOutput {
    @required
    phoneNumber: String

    @required
    name: String

    @required
    email: String

    @required
    balance: Float

    @required
    createdAt: String
}

@http(method: "POST", uri: "/wallets", code: 201)
operation CreateWallet {
    input: CreateWalletInput
    output: CreateWalletOutput
    errors: [
        ConflictError
        ValidationError
    ]
}

structure CreateWalletInput {
    @required
    phoneNumber: String

    @required
    name: String

    @required
    email: String

    balance: Float
}

structure CreateWalletOutput {
    @required
    phoneNumber: String

    @required
    name: String

    @required
    email: String

    @required
    balance: Float

    @required
    createdAt: String
}

@http(method: "PUT", uri: "/wallets/{phoneNumber}", code: 200)
operation UpdateWallet {
    input: UpdateWalletInput
    output: UpdateWalletOutput
    errors: [
        NotFoundError
        ValidationError
    ]
}

structure UpdateWalletInput {
    @required
    @httpLabel
    phoneNumber: String

    name: String
    email: String
}

structure UpdateWalletOutput {
    @required
    phoneNumber: String

    @required
    name: String

    @required
    email: String

    @required
    balance: Float

    @required
    createdAt: String
}

@http(method: "DELETE", uri: "/wallets/{phoneNumber}", code: 204)
operation DeleteWallet {
    input: DeleteWalletInput
    errors: [
        NotFoundError
        ValidationError
    ]
}

structure DeleteWalletInput {
    @required
    @httpLabel
    phoneNumber: String
}

// --- OPERACIONES DE TRANSACCIÓN (YAPEO) ---

@http(method: "POST", uri: "/transactions", code: 201)
operation Yapear {
    input: YapearInput
    output: YapearOutput
    errors: [
        NotFoundError
        InsufficientFundsError
        ValidationError
    ]
}

structure YapearInput {
    @required
    senderPhoneNumber: String

    @required
    receiverPhoneNumber: String

    @required
    amount: Float

    message: String
}

structure YapearOutput {
    @required
    id: String

    @required
    senderPhoneNumber: String

    @required
    receiverPhoneNumber: String

    @required
    amount: Float

    message: String

    @required
    createdAt: String
}

@readonly
@http(method: "GET", uri: "/transactions/{id}", code: 200)
operation GetTransaction {
    input: GetTransactionInput
    output: GetTransactionOutput
    errors: [
        NotFoundError
    ]
}

structure GetTransactionInput {
    @required
    @httpLabel
    id: String
}

structure GetTransactionOutput {
    @required
    id: String

    @required
    senderPhoneNumber: String

    @required
    receiverPhoneNumber: String

    @required
    amount: Float

    message: String

    @required
    createdAt: String
}

@readonly
@http(method: "GET", uri: "/transactions", code: 200)
operation ListTransactions {
    input: ListTransactionsInput
    output: ListTransactionsOutput
}

structure ListTransactionsInput {
    @httpQuery("phoneNumber")
    phoneNumber: String
}

structure ListTransactionsOutput {
    @required
    transactions: TransactionList
}

list TransactionList {
    member: GetTransactionOutput
}

// --- ERRORES ---

@error("client")
structure ValidationError {
    @required
    message: String
}

@error("client")
structure NotFoundError {
    @required
    message: String
}

@error("client")
structure ConflictError {
    @required
    message: String
}

@error("client")
structure InsufficientFundsError {
    @required
    message: String
}
