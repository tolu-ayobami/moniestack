"use client";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import AddCardForm from "@/components/AddCardForm";
import { CardFormType } from "@/components/loans/Schemas";

export default function AddLoanCardPage() {
  const router = useRouter();

  return (
    <AddCardForm
      onSubmit={async (data: CardFormType) => {
        console.log("Loan card:", data);
        // await loanApi.addCard(data)
        toast.success("Card added successfully");
        router.push("/dashboard/loans/payment-options");
      }}
    />
  );
}
