"use client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import AddCardForm from "@/components/AddCardForm";
import { CardFormType } from "@/components/loans/Schemas";

export default function FundWalletAddCardPage() {
  const router = useRouter();

  return (
    <AddCardForm
      title="Add Card"
      subtitle="Add a card to fund your wallet"
      onSubmit={async (data:CardFormType) => {
        console.log("Wallet card:", data);
        // await walletApi.addCard(data)
        router.push("/dashboard/wallet/create-pin");
      }}
    />
  );
}
