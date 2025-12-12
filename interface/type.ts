
export interface TransactionType {
    id: number;
    type: "Deposit" | "Withdrawal";
    date: string;
    time: string;
    amount: string;
    wallet: string;
    status: "success" | "pending" | "failed";
    icons: string;
};