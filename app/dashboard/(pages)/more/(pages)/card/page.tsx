"use client";

import Image from "next/image";
import { useState } from "react";
import { CreditCard, Landmark, Check, X, ShieldOff, Star, Lock, ShieldCheck } from "lucide-react";
import HeaderWithBack from "@/components/HeaderwithBack";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// ── Reusable bottom drawer shell ──────────────────────────────────────────────
function BottomDrawer({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-3xl shadow-2xl"
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-border rounded-full" />
            </div>
            <div className="px-6 pb-10 pt-4">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}


export default function CardsPage() {
  const [actionModal, setActionModal] = useState(false);
  const [deactivateModal, setDeactivateModal] = useState(false);
  const [isDefault, setIsDefault] = useState(false);
  const [hasCard, setHasCard] = useState(false);

  const router = useRouter();

  return (
   <div className="flex flex-col h-dvh bg-moniestack-gradient">
      <HeaderWithBack title="Cards" subtitle="Manage your linked cards" />

      {hasCard ? (
        <>
             <div className="flex-1 overflow-y-auto px-4 mt-6 pb-24">
            <div className=" mt-3 bg-card-gradient rounded-2xl p-6 text-white relative">
              {isDefault && (
                <div className="absolute -top-2 -right-3 bg-green-500 rounded-full p-1">
                  <Check size={18} />
                </div>
              )}
              <div className="flex justify-between items-center">
                <Image src="/icons/Chip.png" alt="chip" width={50} height={50} />
                <div className="flex gap-4">
                  <button
                    onClick={() => setActionModal(true)}
                    className="h-8 my-auto bg-white/20 px-2 rounded-md text-xs"
                  >
                    Manage Card
                  </button>
                  <Image src="/icons/Mastercard.png" alt="master" width={45} height={45} />
                </div>
              </div>
              <p className="mt-6 tracking-widest text-lg">**** **** **** 1234</p>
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

              <div className="fixed  flex gap-3 bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
            <button
              onClick={() => router.push("/dashboard/more/link-card")}
              className="flex-1 bg-[#07187A] text-white py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <CreditCard size={16} /> Link Card
            </button>
            <button
              onClick={() => router.push("/dashboard/more/link-bank")}
              className="flex-1 border border-blue-500 text-blue-600 py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Landmark size={16} /> Link Bank
            </button>
          </div>
        </>
      ) : (
        // ── Empty State ─────────────────────────────────────────────────────
        <div className="flex overflow-y-auto flex-col flex-1 px-5">

          {/* Ghost card placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6"
          >
            <div className="bg-card-gradient rounded-2xl p-6 text-white opacity-40">
              <div className="flex justify-between items-center">
                <div className="w-10 h-7 bg-white/30 rounded-md" />
                <div className="w-10 h-10 bg-white/20 rounded-full" />
              </div>
              <div className="mt-6 flex gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-2 bg-white/40 rounded-full" />
                ))}
              </div>
              <div className="flex justify-between mt-6">
                <div className="space-y-1.5">
                  <div className="w-16 h-1.5 bg-white/30 rounded-full" />
                  <div className="w-24 h-2 bg-white/40 rounded-full" />
                </div>
                <div className="space-y-1.5 flex flex-col items-end">
                  <div className="w-12 h-1.5 bg-white/30 rounded-full" />
                  <div className="w-10 h-2 bg-white/40 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-6 space-y-4"
          >
            <h2 className="text-base font-semibold text-foreground font-poppins">
              No card linked yet
            </h2>
            <p className="text-sm text-muted-foreground font-poppins leading-relaxed">
              Connect your debit or credit card to make loan repayments and wallet
              funding easier. You can set up automatic payments and quickly top up
              your wallet whenever you need to.
            </p>

            {/* Feature pills */}
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg shrink-0">
                  <Lock size={14} className="text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-xs text-muted-foreground font-poppins leading-relaxed">
                  Your card details are protected with{" "}
                  <span className="text-foreground font-medium">bank-level encryption</span>{" "}
                  and stored securely.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg shrink-0">
                  <ShieldCheck size={14} className="text-green-600 dark:text-green-400" />
                </div>
                <p className="text-xs text-muted-foreground font-poppins leading-relaxed">
                  View, manage, or{" "}
                  <span className="text-foreground font-medium">remove your linked cards</span>{" "}
                  anytime from your account settings.
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
               <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-2 safe-area-bottom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mt-auto mb-4 flex gap-4"
          >
            <button
              onClick={() => router.push("/dashboard/more/link-card")}
              className="flex-1 bg-[#07187A] text-white py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
            >
              <CreditCard size={16} /> Link Card
            </button>
            <button
              onClick={() => router.push("/dashboard/more/link-bank")}
              className="flex-1 border border-blue-500 text-blue-600 py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Landmark size={16} /> Link Bank
            </button>
          </motion.div>
          </div>
        </div>
      )}

      {/* ── Action Drawer ─────────────────────────────────────────────────────── */}
      <BottomDrawer isOpen={actionModal} onClose={() => setActionModal(false)}>
        <div className="flex items-start justify-between mb-2">
          <div>
            <h2 className="text-lg font-semibold text-foreground font-poppins">Manage Card</h2>
            <p className="text-sm text-muted-foreground mt-1 font-poppins">
              What would you like to do with this card?
            </p>
          </div>
          <button
            onClick={() => setActionModal(false)}
            className="p-1.5 rounded-full hover:bg-muted transition-colors"
          >
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="bg-card-gradient rounded-xl px-4 py-3 text-white flex justify-between items-center my-5">
          <p className="text-sm tracking-widest">**** 1234</p>
          <p className="text-xs opacity-70">01/22</p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => { setIsDefault(true); setActionModal(false); }}
            className="w-full flex items-center gap-3 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 px-4 py-3.5 rounded-xl text-sm font-medium font-poppins active:scale-[0.98] transition-transform"
          >
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
              <Star size={16} />
            </div>
            Set as default card
          </button>

          <button
            onClick={() => { setDeactivateModal(true); setActionModal(false); }}
            className="w-full flex items-center gap-3 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-4 py-3.5 rounded-xl text-sm font-medium font-poppins active:scale-[0.98] transition-transform"
          >
            <div className="p-2 bg-red-100 dark:bg-red-900/50 rounded-lg">
              <ShieldOff size={16} />
            </div>
            Deactivate card
          </button>
        </div>
      </BottomDrawer>

      {/* ── Deactivate Confirm Drawer ─────────────────────────────────────────── */}
      <BottomDrawer isOpen={deactivateModal} onClose={() => setDeactivateModal(false)}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground font-poppins">Deactivate Card</h2>
            <p className="text-sm text-muted-foreground mt-1 font-poppins">
              Are you sure you want to deactivate this card? This action cannot be undone.
            </p>
          </div>
          <button
            onClick={() => setDeactivateModal(false)}
            className="p-1.5 rounded-full hover:bg-muted transition-colors"
          >
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <ShieldOff size={16} />
            <p className="text-sm font-medium font-poppins">
              Card ending in 1234 will be deactivated
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setDeactivateModal(false)}
            className="flex-1 border border-border text-foreground py-3.5 rounded-xl text-sm font-semibold font-poppins active:scale-[0.98] transition-transform"
          >
            Cancel
          </button>
          <button
            onClick={() => setDeactivateModal(false)}
            className="flex-1 bg-red-500 text-white py-3.5 rounded-xl text-sm font-semibold font-poppins active:scale-[0.98] transition-transform"
          >
            Yes, Deactivate
          </button>
        </div>
      </BottomDrawer>
    </div>
  );
}