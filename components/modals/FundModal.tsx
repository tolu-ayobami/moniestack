"use client";

import { PaymentMethodResult, PaymentMethodType } from "@/interface/type";
import { Wallet, CreditCard, Plus, Landmark, ChevronRight } from "lucide-react";
import { useState } from "react";
import BankTransferSheet from "./bank_transfer_sheet";

interface SavedCard {
  id: string;
  brand: string;
  last4: string;
}

interface Props {
  amount: number;
  onSelect: (result: PaymentMethodResult) => void;
  onClose: () => void;
}

export default function PaymentMethodModal({
  amount,
  onSelect,
  onClose,
}: Props) {
  const [showBankTransfer, setShowBankTransfer] = useState(false);

  const cards: SavedCard[] = [
    { id: "1", brand: "Visa", last4: "4539" },
    { id: "2", brand: "Mastercard", last4: "5399" },
  ];

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-50 bg-black/40 flex items-end">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full bg-white rounded-t-2xl p-4"
        >
          {/* Drag handle */}
          <div className="mx-auto mb-4 h-1 w-10 rounded bg-gray-300" />

          <h3 className="text-center text-black font-semibold mb-4">
            Select Payment Method
          </h3>

          {/* Amount */}
          <div className="text-3xl text-[#0D1227] font-bold  mb-6">
            ₦{amount.toFixed(0)}
          </div>

          <Tile
            icon={<Wallet color="#1e2130ff" />}
            title="Wallet"
            subtitle="Pay using wallet balance"
            onClick={() => onSelect({ type: PaymentMethodType.WALLET })}
          />

          <Divider />

          {cards.map((card) => (
            <Tile
              key={card.id}
              icon={<CreditCard color="#0D1227" />}
              title={`${card.brand} •••• ${card.last4}`}
              onClick={() =>
                onSelect({
                  type: PaymentMethodType.SAVED_CARD,
                  cardId: card.id,
                })
              }
            />
          ))}

          <Divider />

          <Tile
            icon={<Plus color="#0D1227" />}
            title="Add new card"
            onClick={() => onSelect({ type: PaymentMethodType.NEW_CARD })}
          />

          <Tile
            icon={<Landmark color="#0D1227" />}
            title="Bank transfer"
            onClick={() => setShowBankTransfer(true)}
          />
        </div>
      </div>

      {/* Bank Transfer Modal */}
      {showBankTransfer && (
        <BankTransferSheet onClose={() => setShowBankTransfer(false)} />
      )}
    </>
  );
}


function Tile({
  icon,
  title,
  subtitle,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full border rounded-xl p-4 mb-3 flex items-center gap-4 hover:bg-gray-50"
    >
      <div className="text-indigo-700">{icon}</div>

      <div className="flex-1 text-left">
        <div className="font-medium text-black">{title}</div>
        {subtitle && (
          <div className="text-xs text-gray-500">{subtitle}</div>
        )}
      </div>

      <ChevronRight size={16} className="text-gray-400" />
    </button>
  );
}

function Divider() {
  return <div className="my-4 h-px bg-gray-200" />;
}