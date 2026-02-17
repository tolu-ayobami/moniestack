"use client";

import Image from "next/image";
import { useState } from "react";
import { CreditCard, Landmark, Check } from "lucide-react";
import HeaderWithBack from "@/components/HeaderwithBack";
import { useRouter } from "next/navigation";

export default function CardsPage() {
  const [actionModal, setActionModal] = useState(false);
  const [deactivateModal, setDeactivateModal] = useState(false);
  const [isDefault, setIsDefault] = useState(false);
  const router = useRouter();

  const handleGetCard = async () => {
    try {
      const response = await fetch('/api/request-atm-card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to request card');

      const result = await response.json();
      console.log('Card requested:', result);
    } catch (error) {
      console.error('Error requesting card:', error);
    }
  };

  return (
    <div className="min-h-screen  flex flex-col">

      <HeaderWithBack title="Cards" subtitle="Lorem ipsum dolor acrt" />


      <div className="px-5 mt-6 relative">
        <div className="bg-card-gradient rounded-2xl p-6 text-white relative">
          {isDefault && (
            <div className="absolute -top-3 -right-3 bg-green-500 rounded-full p-1">
              <Check size={18} />
            </div>
          )}

          <div className="flex justify-between items-center">

            <Image src="/icons/Chip.png" alt="chip" width={50} height={50} />

            <div className="flex gap-4">
              <button
                onClick={() => setActionModal(true)}
                className="h-8  my-auto bg-white/20 px-2 rounded-md text-xs"
              >
                Manage Card
              </button>

              <div className="">
                <Image src="/icons/Mastercard.png" alt="master" width={45} height={45} />
              </div>

            </div>
          </div>

          <p className="mt-6 tracking-widest text-lg">
            **** **** **** 1234
          </p>

          <div className="flex justify-between mt-6 text-sm">
            <div>
              <p className="text-xs opacity-70">Cardholder Name</p>
              <p>Kingsley Chukwuemeka</p>
            </div>
            <div>
              <p className="text-[10px] opacity-70">Expiry Date</p>
              <p className="text-[17px] float-right">01/22</p>
            </div>
          </div>
        </div>
      </div>


      <div className="mt-auto mb-10 p-5 flex gap-4">
        <button onClick={() => router.push("/dashboard/more/link-card")} className="flex-1 bg-[#07187A] text-white py-3 rounded-lg flex items-center justify-center gap-2">
          <CreditCard size={16} /> Link Card
        </button>
        <button onClick={() => router.push("/dashboard/more/link-bank")} className="flex-1 border border-blue-500 text-blue-600 py-3 rounded-lg flex items-center justify-center gap-2">
          <Landmark size={16} /> Link Bank
        </button>
      </div>


      {actionModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white w-80 rounded-xl p-6">
            <h2 className="font-semibold">Make an action</h2>
            <p className="text-sm text-gray-500 mt-1">
              What would you like to do?
            </p>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => {
                  setIsDefault(true);
                  setActionModal(false);
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm"
              >
                Set as default
              </button>

              <button
                onClick={() => {
                  setDeactivateModal(true);
                  setActionModal(false);
                }}
                className="bg-red-400 text-white px-4 py-2 rounded-md text-sm"
              >
                Deactivate
              </button>
            </div>
          </div>
        </div>
      )}


      {deactivateModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white w-80 rounded-xl p-6">
            <h2 className="font-semibold">Deactivate Card</h2>
            <p className="text-sm text-gray-500 mt-1">
              Are you sure you can to deactivate this card?
            </p>

            <div className="flex gap-8 mt-6">
              <button
                onClick={() => setDeactivateModal(false)}
                className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm"
              >
                Yes
              </button>

              <button
                onClick={() => setDeactivateModal(false)}
                className="bg-red-400 text-white px-4 py-2 rounded-md text-sm"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
