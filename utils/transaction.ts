import { TransactionType } from "../interface/type";

export const transactions: TransactionType[] = [
  {
    id: 1,
    type: "Deposit",
    createdAt: "2026-01-01T11:30:00Z",
    amount: 50000,
    wallet: "Main Wallet",
    status: "success",
    icon: "/icons/div (2).png",
  },
  {
    id: 2,
    type: "Withdrawal",
    createdAt: "2025-12-31T15:15:00Z",
    amount: 12000,
    wallet: "Main Wallet",
    status: "pending",
    icon: "/icons/div.png",
  },
  {
    id: 3,
    type: "Deposit",
    createdAt: "2025-12-30T09:45:00Z",
    amount: 25000,
    wallet: "Main Wallet",
    status: "success",
    icon: "/icons/div (2).png",
  },
  {
    id: 4,
    type: "Withdrawal",
    createdAt: "2025-12-28T18:20:00Z",
    amount: 8500,
    wallet: "Main Wallet",
    status: "failed",
    icon: "/icons/div.png",
  },
];
