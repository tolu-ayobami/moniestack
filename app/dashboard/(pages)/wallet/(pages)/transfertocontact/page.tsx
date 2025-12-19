"use client";
import SendToContactForm from "@/components/wallet/WalletTransfertoContact";
import { useRouter } from "next/navigation";

export default function WalletSendMoneyPage() {

  const router = useRouter()

  const handleSendMoney = async (data: { amount: number; contact: string }) => {
    console.log("Send money payload:", data);
    router.push("/dashboard/wallet/input-pin")

    // Example: call your API
    // await fetch("/api/wallet/send", {
    //   method: "POST",
    //   body: JSON.stringify(data),
    // });
  };

  return (
    <SendToContactForm
      title="Send Money"
      subtitle="Choose recipient and amount"
      buttonText="Send"
      onSubmit={handleSendMoney}
    />
  );
}
