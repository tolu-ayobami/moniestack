"use client"
import { useState, useEffect} from "react";
import WalletPin from "@/components/wallet/pin/PinForm";
import HeaderWithBack from "@/components/HeaderwithBack";
import { SuccessModal } from "@/components/modals/successmodal";
import { useRouter, useSearchParams } from "next/navigation";
export default function InputPinPage() {

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

   const router = useRouter();

  const searchParams = useSearchParams();

  const intentId = searchParams.get("intent");

 
  const [loading, setLoading] = useState(false);

  
  {/* useEffect(() => {
    if (!intentId) {
      router.replace("/dashboard/wallet");
    }
  }, [intentId, router]);*/}

  const handleConfirmPin = async (pin: string) => {
    //if (!intentId) return;

     setIsSuccessOpen(true);

    try {
      setLoading(true);
      const response = await fetch("/api/wallet/confirm", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intentId,
          pin,
        }),
      });

      if (!response.ok) {
        throw new Error("PIN confirmation failed");
      }

     
    } catch (error) {
      console.error("PIN confirmation failed", error);
     // alert("Invalid PIN or transaction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      <HeaderWithBack title="Input Pin" subtitle="Input your pin" />

      <WalletPin
        title="Enter PIN"
        description="Confirm transaction with your PIN"
        buttonText="Confirm"
        onSubmit={handleConfirmPin}
      />

      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={() => {
          setIsSuccessOpen(false);
        }}
        title="Transaction Successfull"
        message="Your transaction was successfull."
        actionLabel="Back"
        actionHref={`/dashboard/wallet`}
        iconSrc="/icons/success.svg"
      />
    </div>
  );
}
