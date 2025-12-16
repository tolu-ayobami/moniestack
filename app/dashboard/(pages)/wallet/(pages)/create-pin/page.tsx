"use client"
import { useState } from "react";
import WalletPin from "@/components/wallet/pin/PinForm";
import { useMutation } from "@tanstack/react-query";
import { createPinApi } from "@/services/wallet";
import HeaderWithBack from "@/components/HeaderwithBack";
import { SuccessModal } from "@/components/modals/successmodal";

export default function CreatePinPage() {
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  return (
    <div className="pt-4">
      <HeaderWithBack title="Create Pin" subtitle="Input your pin" />
      <WalletPin
        title="Create Transaction PIN"
        description="This PIN will be required for wallet transactions"
        buttonText="Create PIN"
        onSubmit={async (pin) => {
          console.log("Create PIN:", pin);
          // await api.createPin(pin)
          setIsSuccessOpen(true);
        }}
      />
      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={() => {
          setIsSuccessOpen(false);
        }}
        title="Pin Created"
        message="Your pin has ben created."
        actionLabel="Back"
        actionHref={`/dashboard/wallet`}
        iconSrc="/icons/success.svg"
      />
    </div>
  );
}
