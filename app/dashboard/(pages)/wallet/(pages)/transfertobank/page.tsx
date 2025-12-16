"use client"; 
import WalletTransferForm from "@/components/wallet/WalletTransfertoBank";
import { useRouter } from "next/navigation";

export default function FundWalletPage() {
  const banks = [
    { label: "Access Bank", value: "access" },
    { label: "GTBank", value: "gtbank" },
    { label: "Zenith Bank", value: "zenith" },
  ];
 const router = useRouter()
  return (
    <WalletTransferForm
      banks={banks}
      onSubmit={(data) => {
        console.log("Form data:", data);
        router.push("/dashboard/wallet/input-pin")
        // later → call your API here
      }}
    />
  );
}
