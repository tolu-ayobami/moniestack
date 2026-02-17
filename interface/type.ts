
export interface TransactionType {
  id: number;
  type: "Deposit" | "Withdrawal";
  createdAt: string;
  amount: number;
  wallet: string;
  status: "success" | "pending" | "failed";
  icon: string;
  bankName: string;
  accountName: string;
  remark:string;
  accountNumber:string;
}

export enum PaymentMethodType {
  WALLET = "wallet",
  SAVED_CARD = "saved_card",
  NEW_CARD = "new_card",
  BANK_TRANSFER = "bank_transfer",
}

export type PaymentMethodResult =
  | { type: PaymentMethodType.WALLET }
  | { type: PaymentMethodType.SAVED_CARD; cardId: string }
  | { type: PaymentMethodType.NEW_CARD }
  | { type: PaymentMethodType.BANK_TRANSFER };


export type Beneficiary = {
  id: string
  accountName: string
  accountNumber: string
  bankName: string
}
