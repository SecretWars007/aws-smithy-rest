export declare class Transaction {
    readonly id: string;
    readonly senderPhoneNumber: string;
    readonly receiverPhoneNumber: string;
    readonly amount: number;
    readonly message: string | undefined;
    readonly createdAt: Date;
    constructor(id: string, senderPhoneNumber: string, receiverPhoneNumber: string, amount: number, message: string | undefined, createdAt?: Date);
    private validate;
}
