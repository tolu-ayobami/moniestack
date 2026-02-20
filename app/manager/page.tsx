"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { Logout } from "iconsax-reactjs";

interface ConversationSummary {
    conversationId: string;
    user: { name: string; avatar: string };
    loanReference: string;
    status: "open" | "closed";
    lastMessage: string;
    lastMessageAt: string;
    unreadCount: number;
}

const MOCK_CONVERSATIONS: ConversationSummary[] = [
    {
        conversationId: "conversation_12345",
        user: { name: "Tolu Adewale", avatar: "/avatar.jpg" },
        loanReference: "LN-20394",
        status: "open",
        lastMessage: "Thank you! When will I receive the funds?",
        lastMessageAt: "2026-02-19T09:03:00.000Z",
        unreadCount: 2,
    },
    {
        conversationId: "conversation_12346",
        user: { name: "Chioma Obi", avatar: "/avatar2.jpg" },
        loanReference: "LN-20401",
        status: "open",
        lastMessage: "Please send my repayment schedule",
        lastMessageAt: "2026-02-19T08:45:00.000Z",
        unreadCount: 1,
    },
    {
        conversationId: "conversation_12347",
        user: { name: "Emeka Nwosu", avatar: "/avatar3.jpg" },
        loanReference: "LN-20388",
        status: "closed",
        lastMessage: "Thank you for your help!",
        lastMessageAt: "2026-02-18T14:30:00.000Z",
        unreadCount: 0,
    },
];

function relativeTime(isoString: string): string {
    const diff = Date.now() - new Date(isoString).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
}

function Avatar({ name, src }: { name: string; src: string }) {
    const [error, setError] = useState(false);
    const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
    if (error) {
        return (
            <div className="w-12 h-12 rounded-full bg-[#0E2190]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-[#0E2190]">{initials}</span>
            </div>
        );
    }
    return (
        <img
            src={src}
            alt={name}
            onError={() => setError(true)}
            className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
    );
}

function ConversationRow({ conv, onClick }: { conv: ConversationSummary; onClick: () => void }) {
    return (
        <motion.button
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-[#F0F3FF] transition-colors text-left border-b border-gray-100 last:border-0"
        >
            <div className="relative">
                <Avatar name={conv.user.name} src={conv.user.avatar} />
                {conv.status === "open" && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                )}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-semibold text-gray-900 truncate">{conv.user.name}</p>
                    <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">
                        {relativeTime(conv.lastMessageAt)}
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500 truncate max-w-[200px]">{conv.lastMessage}</p>
                    {conv.unreadCount > 0 && (
                        <span className="ml-2 flex-shrink-0 bg-[#0E2190] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {conv.unreadCount}
                        </span>
                    )}
                </div>
                <p className="text-[10px] text-[#0E2190]/60 mt-0.5 font-medium">{conv.loanReference}</p>
            </div>
        </motion.button>
    );
}

// ── Manager avatar menu (top right) ──────────────────────────────────────────

function ManagerAvatarMenu() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [confirmLogout, setConfirmLogout] = useState(false);

    const handleLogout = () => {
        // TODO: Clear your auth token / store here
        // authStore.logout();
        // localStorage.removeItem('token');
        router.push("/login");
    };

    return (
        <div className="relative">
            <button
                onClick={() => setOpen((p) => !p)}
                className="w-9 h-9 rounded-full bg-[#0E2190]/10 flex items-center justify-center hover:bg-[#0E2190]/20 transition-colors"
            >
                <span className="text-sm font-bold text-[#0E2190]">JA</span>
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: -6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: -6 }}
                            transition={{ duration: 0.13 }}
                            className="absolute top-full right-0 mt-2 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden min-w-[180px]"
                        >
                            {/* Manager info */}
                            <div className="px-4 py-3 border-b border-gray-50">
                                <p className="text-sm font-semibold text-gray-900">John Ade</p>
                                <p className="text-[10px] text-gray-400">Account Manager</p>
                            </div>
                            <button
                                onClick={() => { setOpen(false); setConfirmLogout(true); }}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors text-left"
                            >
                                <span><Logout /></span>
                                <span className="font-medium">Log Out</span>
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Logout confirm dialog */}
            <AnimatePresence>
                {confirmLogout && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/50 flex items-end justify-center pb-8 px-4"
                        onClick={() => setConfirmLogout(false)}
                    >
                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 40, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 className="text-base font-bold text-gray-900 mb-1">Log out?</h3>
                            <p className="text-sm text-gray-500 mb-6">You will be signed out of your account.</p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setConfirmLogout(false)}
                                    className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="flex-1 py-3 rounded-2xl bg-red-500 text-sm font-semibold text-white hover:bg-red-600 transition-colors"
                                >
                                    Log Out
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function ManagerConversationsPage() {
    const router = useRouter();
    const [conversations, setConversations] = useState<ConversationSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<"all" | "open" | "closed">("all");

    useEffect(() => {
        // TODO: Replace with real API call
        // const res = await fetch('/api/manager/conversations', {
        //   headers: { 'Authorization': `Bearer ${token}` }
        // });
        // const data = await res.json();
        // setConversations(data.data);

        const load = async () => {
            await new Promise((r) => setTimeout(r, 600));
            setConversations(MOCK_CONVERSATIONS);
            setLoading(false);
        };
        load();
    }, []);

    const filtered = conversations.filter((c) =>
        filter === "all" ? true : c.status === filter
    );
    const openCount = conversations.filter((c) => c.status === "open").length;

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <Spin indicator={<LoadingOutlined style={{ fontSize: 32, color: "#0E2190" }} spin />} />
                    <p className="text-sm text-gray-400">Loading conversations...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b px-4 py-4 sticky top-0 z-10">
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <h1 className="text-lg font-bold text-gray-900">Conversations</h1>
                        <p className="text-xs text-gray-400">
                            {openCount} open {openCount === 1 ? "conversation" : "conversations"}
                        </p>
                    </div>

                    <ManagerAvatarMenu />
                </div>

                {/* Filter tabs */}
                <div className="flex gap-2">
                    {(["all", "open", "closed"] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`
                                px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors
                                ${filter === f
                                    ? "bg-[#0E2190] text-white"
                                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                }
                            `}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Conversation list */}
            <div className="flex-1 overflow-y-auto bg-white">
                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-400">
                        <span className="text-4xl">💬</span>
                        <p className="text-sm">No {filter !== "all" ? filter : ""} conversations</p>
                    </div>
                ) : (
                    filtered.map((conv) => (
                        <ConversationRow
                            key={conv.conversationId}
                            conv={conv}
                            onClick={() => router.push(`/manager/${conv.conversationId}`)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}