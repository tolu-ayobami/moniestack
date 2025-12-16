"use client"
import { useState } from "react";
import WalletPin from "@/components/wallet/pin/PinForm";
import HeaderWithBack from "@/components/HeaderwithBack";
import { SuccessModal } from "@/components/modals/successmodal";

export default function InputPinPage() {

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  return (
    <div className="pt-4">
      <HeaderWithBack title="Input Pin" subtitle="Input your pin" />

      <WalletPin
        title="Enter PIN"
        description="Confirm transaction with your PIN"
        buttonText="Confirm"
        onSubmit={async (pin) => {
          console.log("Transaction PIN:", pin);
          // await api.confirmTransaction(pin)
          setIsSuccessOpen(true);
        }}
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
