
import {TransactionType} from "../interface/type"

export const transactions: TransactionType[] = [
  {
    id: 1,
    type: "Deposit",
    date: "05 Dec 2025",
    time: "11:30 AM",
    amount: "₦50,000",
    wallet: "Main Wallet",
    status: "success",
    icons:"/icons/div (2).png"
  },
  {
    id: 2,
    type: "Withdrawal",
    date: "04 Dec 2025",
    time: "03:15 PM",
    amount: "₦12,000",
    wallet: "Main Wallet",
    status: "pending",
    icons:"/icons/div.png"
  },
  {
    id: 3,
    type: "Deposit",
    date: "03 Dec 2025",
    time: "09:45 AM",
    amount: "₦25,000",
    wallet: "Main Wallet",
    status: "success",
    icons:"/icons/div (2).png"
  },
  {
    id: 4,
    type: "Withdrawal",
    date: "02 Dec 2025",
    time: "06:20 PM",
    amount: "₦8,500",
    wallet: "Main Wallet",
    status: "failed",
    icons:"/icons/div.png"
  },
];