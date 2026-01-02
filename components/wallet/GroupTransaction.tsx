import { TransactionType } from "../../interface/type";

export type GroupedTransactions = {
  today: TransactionType[];
  yesterday: TransactionType[];
  earlier: TransactionType[];
};

export function groupTransactions(
  transactions: TransactionType[]
): GroupedTransactions {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const grouped: GroupedTransactions = {
    today: [],
    yesterday: [],
    earlier: [],
  };

  transactions.forEach((tx) => {
    const txDate = new Date(tx.createdAt);
    txDate.setHours(0, 0, 0, 0);

    if (txDate.getTime() === today.getTime()) {
      grouped.today.push(tx);
    } else if (txDate.getTime() === yesterday.getTime()) {
      grouped.yesterday.push(tx);
    } else {
      grouped.earlier.push(tx);
    }
  });

  return grouped;
}
