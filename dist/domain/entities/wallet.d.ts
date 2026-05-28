export declare class Wallet {
    readonly phoneNumber: string;
    name: string;
    email: string;
    balance: number;
    readonly createdAt: Date;
    constructor(phoneNumber: string, name: string, email: string, balance: number, createdAt?: Date);
    private validate;
    deposit(amount: number): void;
    withdraw(amount: number): void;
}
