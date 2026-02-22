"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "iconsax-reactjs";
import { MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { closeConversation } from "@/services/chat";

interface Props {
    name: string;
    avatar: string;
    status: "online" | "offline";
    loanReference: string;
    viewerRole: "user" | "manager";
    conversationId: string;
}


interface MenuItem {
    label: string;
    icon: string;
    onClick: () => void;
    danger?: boolean;
}


function DropdownMenu({ items, onClose }: { items: MenuItem[]; onClose: () => void }) {
    return (
        <>
            <div className="fixed inset-0 z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.92, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -6 }}
                transition={{ duration: 0.14 }}
                className="absolute top-full right-0 mt-1 z-50 bg-card rounded-xl shadow-2xl border border-border overflow-hidden min-w-[200px]"
            >
                {items.map((item, i) => (
                    <button
                        key={i}
                        onClick={() => { item.onClick(); onClose(); }}
                        className={`
                            w-full text-left flex items-center gap-3 px-4 py-3 text-sm transition-colors
                            ${i > 0 ? "border-t border-border" : ""}
                            ${item.danger
                                ? "text-red-500 hover:bg-background"
                                : "text-foreground hover:bg-background"
                            }
                        `}
                    >
                        <span className="text-base">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </motion.div>
        </>
    );
}


function ConfirmDialog({
    title,
    message,
    confirmLabel,
    onConfirm,
    onCancel,
}: {
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/50 flex items-end justify-center pb-8 px-4"
            onClick={onCancel}
        >
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-card rounded-3xl p-6 w-full max-w-sm shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="text-base font-bold text-foreground mb-1">{title}</h3>
                <p className="text-sm text-foreground mb-6">{message}</p>
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-3 rounded-2xl border border-border text-sm font-semibold text-foreground transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-3 rounded-2xl bg-red-500 text-sm font-semibold text-white hover:bg-red-600 transition-colors"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
    useEffect(() => {
        const t = setTimeout(onDone, 2500);
        return () => clearTimeout(t);
    }, [onDone]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] bg-gray-900 text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg whitespace-nowrap"
        >
            {message}
        </motion.div>
    );
}



export default function ChatHeader({
    name,
    avatar,
    status,
    loanReference,
    viewerRole,
    conversationId,
}: Props) {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);
    const [confirmDialog, setConfirmDialog] = useState<null | "close" | "logout">(null);
    const [toast, setToast] = useState<string | null>(null);

    const showToast = (msg: string) => setToast(msg);

    const handleCopyRef = () => {
        navigator.clipboard.writeText(loanReference);
        showToast("Loan reference copied!");
    };

    const handleCloseConversation = async () => {
        try {
            await closeConversation(conversationId);
            showToast("Conversation closed");
            // Navigate back to manager list
            router.push("/manager");
        } catch {
            showToast("Failed to close conversation");
        }
        setConfirmDialog(null);
    };

    const handleLogout = () => {
        // TODO: Clear your auth store / token here
        // authStore.logout();
        // localStorage.removeItem('token');
        router.push("/login");
        setConfirmDialog(null);
    };

    // ── Menu items differ by role ─────────────────────────────────────────
    const userMenuItems: MenuItem[] = [
        {
            label: "Loan Reference",
            icon: "",
            onClick: handleCopyRef,
        },
        {
            label: "View Loan Details",
            icon: "",
            onClick: () => router.push("/dashboard/loans"),
        },
        {
            label: "Log Out",
            icon: "",
            onClick: () => setConfirmDialog("logout"),
            danger: true,
        },
    ];

    const managerMenuItems: MenuItem[] = [
        {
            label: "Copy Loan Ref",
            icon: "",
            onClick: handleCopyRef,
        },
        {
            label: "Mark as Resolved",
            icon: "",
            onClick: () => showToast("Marked as resolved"),
        },
        {
            label: "Close Conversation",
            icon: "",
            onClick: () => setConfirmDialog("close"),
            danger: true,
        },
        {
            label: "Log Out",
            icon: "",
            onClick: () => setConfirmDialog("logout"),
            danger: true,
        },
    ];

    const menuItems = viewerRole === "manager" ? managerMenuItems : userMenuItems;

    return (
        <>
             <div className="sticky top-0 z-50  border-b border-border bg-background/80 backdrop-blur-md  py-2 md:py-4">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-background border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10"
                >
                    <button
                        onClick={() => router.back()}
                        className=" hover:bg-muted rounded-lg transition-colors"
                    >
                        <ArrowLeft size={20} className="text-foreground" />
                    </button>

                    <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm font-poppins">
                            {name.charAt(0)}
                        </div>
                        <div
                            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${status === "online" ? "bg-green-500" : "bg-gray-400"
                                }`}
                        />
                    </div>

                    <div className="flex-1 min-w-0">
                        <h2 className="text-sm font-semibold text-foreground font-poppins truncate">
                            {name}
                        </h2>
                        <p className="text-xs text-muted-foreground font-poppins">
                            {status === "online" ? "Online" : "Offline"} • Ref: {loanReference}
                        </p>
                    </div>

                    {/* Three-dot button */}
                    <div className="relative">
                        <button
                            onClick={() => setMenuOpen((p) => !p)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                        >
                            <MoreVertical size={20} className="text-muted-foreground" />
                        </button>

                        <AnimatePresence>
                            {menuOpen && (
                                <DropdownMenu
                                    items={menuItems}
                                    onClose={() => setMenuOpen(false)}
                                />
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <div className="mt-2 text-xs text-gray-400 px-3">
                    This conversation is recorded for compliance and quality purposes.
                </div>
            </div>

            {/* Confirm dialogs */}
            <AnimatePresence>
                {confirmDialog === "logout" && (
                    <ConfirmDialog
                        title="Log out?"
                        message="You will be signed out of your account."
                        confirmLabel="Log Out"
                        onConfirm={handleLogout}
                        onCancel={() => setConfirmDialog(null)}
                    />
                )}
                {confirmDialog === "close" && (
                    <ConfirmDialog
                        title="Close conversation?"
                        message="This will mark the conversation as closed. The customer will no longer be able to send messages."
                        confirmLabel="Close"
                        onConfirm={handleCloseConversation}
                        onCancel={() => setConfirmDialog(null)}
                    />
                )}
            </AnimatePresence>

            {/* Toast */}
            <AnimatePresence>
                {toast && (
                    <Toast message={toast} onDone={() => setToast(null)} />
                )}
            </AnimatePresence>
        </>
    );
}