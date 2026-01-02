
export interface TransactionType {
  id: number;
  type: "Deposit" | "Withdrawal";
  createdAt: string; 
  amount: number;
  wallet: string;
  status: "success" | "pending" | "failed";
  icon: string;
}
