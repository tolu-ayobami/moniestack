"use client";

import { PaymentMethodResult, PaymentMethodType } from "@/interface/type";
import { Wallet, CreditCard, Plus, Landmark, ChevronRight } from "lucide-react";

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
  const cards: SavedCard[] = [
    { id: "1", brand: "Visa", last4: "4539" },
    { id: "2", brand: "Mastercard", last4: "5399" },
  ];

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/40 flex items-end">
      <div className="w-full bg-white rounded-t-2xl p-4">
        {/* Drag handle */}
        <div className="mx-auto mb-4 h-1 w-10 rounded bg-gray-300" />

        <h3 className="text-center font-semibold mb-4">
          Select Payment Method
        </h3>

        {/* Amount */}
        <div className="text-3xl font-bold text-indigo-700 mb-6">
          ₦{amount.toFixed(0)}
        </div>

        <Tile
          icon={<Wallet />}
          title="Wallet"
          subtitle="Pay using wallet balance"
          onClick={() => onSelect({ type: PaymentMethodType.WALLET })}
        />

        <Divider />

        {cards.map((card) => (
          <Tile
            key={card.id}
            icon={<CreditCard />}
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
          icon={<Plus />}
          title="Add new card"
          onClick={() => onSelect({ type: PaymentMethodType.NEW_CARD })}
        />

        <Tile
          icon={<Landmark />}
          title="Bank transfer"
          onClick={() => onSelect({ type: PaymentMethodType.BANK_TRANSFER })}
        />

        {/*<button
          onClick={onClose}
          className="mt-4 w-full text-sm text-gray-500"
        >
          Cancel
        </button>*/}
      </div>
    </div>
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
        <div className="font-medium">{title}</div>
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
