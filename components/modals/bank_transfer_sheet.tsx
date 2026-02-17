"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface BankTransferSheetProps {
  onClose: () => void;
}

export default function BankTransferSheet({ onClose }: BankTransferSheetProps) {
  const router = useRouter();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleDone = () => {
    router.refresh();
    router.push("/dashboard/wallet");
    // router.refresh();
  };


  return (
    <div
      //onClick={onClose}
      className="fixed inset-0 z-[60] bg-black/40 flex items-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-card rounded-t-2xl p-5 flex flex-col"
        style={{ height: "75vh" }}
      >
        {/* Drag handle */}
        <div className="mx-auto mb-5 h-1 w-10 rounded bg-border" />

        {/* Title */}
        <h2 className="text-[22px] text-foreground font-semibold mb-2">Bank Transfer</h2>
        <p className="text-card-foreground mb-6">
          Transfer to the account below to fund your wallet
        </p>

        {/* Account Details */}
        <InfoTile label="Bank Name" value="MoniStack Wallet" />

        <InfoTile
          label="Account Number"
          value="9087654323"
          copyable
          onCopy={() => copyToClipboard("9087654323", "account")}
          isCopied={copiedField === "account"}
        />

        <InfoTile label="Account Name" value="John Doe" />

        {/* Instructions */}
        <div className="bg-card rounded-lg p-3 mb-4">
          <p className="text-[13px] text-card-foreground leading-relaxed">
            • Transfer the exact amount<br />
            • Wallet is credited automatically<br />
            • May take up to 2 minutes
          </p>
        </div>


        <div className="flex-1" />


        <button
          onClick={handleDone}
          className="w-full bg-[#07187A] mt-10 text-white py-4 rounded-lg font-medium hover:bg-[#1a1f3a] transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}

function InfoTile({
  label,
  value,
  copyable = false,
  onCopy,
  isCopied = false,
}: {
  label: string;
  value: string;
  copyable?: boolean;
  onCopy?: () => void;
  isCopied?: boolean;
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex-1">
        <p className="text-card-foreground text-sm mb-1">{label}</p>
        <p className="text-lg text-foreground font-semibold">{value}</p>
      </div>

      {copyable && (
        <button
          onClick={onCopy}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Copy to clipboard"
        >
          {isCopied ? (
            <Check className="w-5 h-5 text-green-600" />
          ) : (
            <Copy className="w-5 h-5 text-card-foreground" />
          )}
        </button>
      )}
    </div>
  );
}