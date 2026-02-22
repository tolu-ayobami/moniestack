"use client";

import { Message } from "@/interface/chat_type";
import { motion, AnimatePresence } from "framer-motion";
import { Delete, Reply } from "lucide-react";
import { useState } from "react";

interface Props {
    message: Message;
    isOwn: boolean;
    allMessages: Message[];
    onReply: (message: Message) => void;
    onDelete: (messageId: string) => void;
    isLast?: boolean;
}

const SentTick = () => (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" className="inline-block flex-shrink-0">
        <path d="M1 5L5 9L13 1" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const DeliveredTick = () => (
    <svg width="20" height="10" viewBox="0 0 20 10" fill="none" className="inline-block flex-shrink-0">
        <path d="M1 5L5 9L13 1" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 5L11 9L19 1" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ReadTick = () => (
    <svg width="20" height="10" viewBox="0 0 20 10" fill="none" className="inline-block flex-shrink-0">
        <path d="M1 5L5 9L13 1" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 5L11 9L19 1" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

function StatusTick({ status }: { status: Message["status"] }) {
    if (status === "sent") return <SentTick />;
    if (status === "delivered") return <DeliveredTick />;
    if (status === "read") return <ReadTick />;
    return null;
}

function formatTime(isoString: string): string {
    return new Date(isoString).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function ImageViewer({ src, onClose }: { src: string; onClose: () => void }) {
    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.img
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    src={src}
                    alt="Full size"
                    className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                />
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg transition-colors"
                >
                    ✕
                </button>
            </motion.div>
        </AnimatePresence>
    );
}

// ── PDF Viewer ────────────────────────────────────────────────────────────────

function PdfViewer({ src, onClose }: { src: string; onClose: () => void }) {
    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-2xl w-full max-w-2xl h-[85vh] flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50">
                        <div className="flex items-center gap-2">
                            <span className="text-red-500 text-lg">📄</span>
                            <span className="text-sm font-semibold text-gray-700">Document</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <a href={src} download className="text-xs text-[#0E2190] font-medium hover:underline" onClick={(e) => e.stopPropagation()}>
                                Download
                            </a>
                            <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm transition-colors">
                                ✕
                            </button>
                        </div>
                    </div>
                    <iframe src={src} className="flex-1 w-full border-0" title="PDF Document" />
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

// ── Attachment Display ────────────────────────────────────────────────────────

function AttachmentDisplay({ attachment, isOwn }: { attachment: string; isOwn: boolean }) {
    const [showImageViewer, setShowImageViewer] = useState(false);
    const [showPdfViewer, setShowPdfViewer] = useState(false);

    const isImage = attachment.startsWith("data:image") || /\.(jpg|jpeg|png|gif|webp)(\?|$)/i.test(attachment);
    const isPdf = attachment.startsWith("data:application/pdf") || /\.pdf(\?|$)/i.test(attachment);

    if (isImage) {
        return (
            <>
                <img
                    src={attachment}
                    alt="attachment"
                    className="max-w-[220px] w-full rounded-xl mb-1.5 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={(e) => { e.stopPropagation(); setShowImageViewer(true); }}
                />
                {showImageViewer && <ImageViewer src={attachment} onClose={() => setShowImageViewer(false)} />}
            </>
        );
    }

    if (isPdf) {
        return (
            <>
                <button
                    onClick={(e) => { e.stopPropagation(); setShowPdfViewer(true); }}
                    className={`flex items-center gap-2.5 mb-1.5 rounded-xl px-3 py-2.5 w-full text-left transition-colors ${isOwn ? "bg-white/15 hover:bg-white/25" : "bg-gray-100 hover:bg-gray-200"}`}
                >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${isOwn ? "bg-white/20" : "bg-red-100"}`}>
                        <span className="text-lg">📄</span>
                    </div>
                    <div className="min-w-0">
                        <p className={`text-xs font-semibold truncate ${isOwn ? "text-white" : "text-gray-700"}`}>PDF Document</p>
                        <p className={`text-[10px] ${isOwn ? "text-blue-200" : "text-gray-400"}`}>Tap to view</p>
                    </div>
                </button>
                {showPdfViewer && <PdfViewer src={attachment} onClose={() => setShowPdfViewer(false)} />}
            </>
        );
    }

    return (
        <a
            href={attachment}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex items-center gap-2.5 mb-1.5 rounded-xl px-3 py-2.5 no-underline transition-colors ${isOwn ? "bg-white/15 hover:bg-white/25" : "bg-gray-100 hover:bg-gray-200"}`}
        >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${isOwn ? "bg-white/20" : "bg-blue-100"}`}>
                <span className="text-lg">📎</span>
            </div>
            <div className="min-w-0">
                <p className={`text-xs font-semibold truncate ${isOwn ? "text-white" : "text-gray-700"}`}>Document</p>
                <p className={`text-[10px] ${isOwn ? "text-blue-200" : "text-gray-400"}`}>Tap to open</p>
            </div>
        </a>
    );
}

// ── Reply Preview — tapping it scrolls to the original message ───────────────

function ReplyPreview({
    replyToId,
    allMessages,
    isOwn,
}: {
    replyToId: string;
    allMessages: Message[];
    isOwn: boolean;
}) {
    const original = allMessages.find((m) => m.id === replyToId);
    if (!original) return null;

    //  This is the scroll-to function
    const handleScrollToOriginal = (e: React.MouseEvent) => {
        // Stop the click going up to the bubble's context menu toggle
        e.stopPropagation();

        // Find the original message's DOM element by its data-message-id attribute
        const el = document.querySelector(`[data-message-id="${replyToId}"]`);
        if (!el) return;

        // Scroll it smoothly into the centre of the screen
        el.scrollIntoView({ behavior: "smooth", block: "center" });

        // Flash highlight: add a class, then remove it after the animation
        el.classList.add("message-highlight");
        setTimeout(() => el.classList.remove("message-highlight"), 1500);
    };

    return (
        <button
            onClick={handleScrollToOriginal}
            className={`
                w-full text-left mb-2 px-2.5 py-1.5 rounded-lg border-l-4 text-xs
                transition-colors cursor-pointer
                ${isOwn
                    ? "bg-white/10 border-white/50 text-blue-100 hover:bg-white/20"
                    : "bg-gray-50 border-[#0E2190]/40 text-gray-500 hover:bg-gray-100"
                }
            `}
        >
            <p className={`font-semibold text-[10px] mb-0.5 ${isOwn ? "text-blue-200" : "text-[#0E2190]"}`}>
                {original.senderRole === "user" ? "You" : "Account Manager"}
            </p>
            <p className="truncate max-w-[200px]">
                {original.attachment && !original.text ? "📎 Attachment" : original.text}
            </p>
        </button>
    );
}

// ── Context Menu ──────────────────────────────────────────────────────────────

function ContextMenu({
    isOwn,
    isLast,
    onReply,
    onDelete,
    onClose,
}: {
    isOwn: boolean;
    isLast: boolean;
    onReply: () => void;
    onDelete: () => void;
    onClose: () => void;
}) {
    return (
        <>
            <div className="fixed inset-0 z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.12 }}
                className={`
                    absolute z-50 bg-white rounded-2xl shadow-2xl border border-gray-100
                    overflow-hidden min-w-[150px]
                    ${isOwn ? "right-0" : "left-0"}
                    ${isLast ? "bottom-full mb-2" : "top-full mt-2"}
                `}
            >
                <p className="text-[10px] uppercase tracking-widest text-gray-400 px-4 pt-3 pb-1 font-semibold">
                    Message
                </p>
                <button
                    onClick={() => { onReply(); onClose(); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
                >
                    <Reply size={15} />
                    <span>Reply</span>
                </button>
                {isOwn && (
                    <button
                        onClick={() => { onDelete(); onClose(); }}
                        className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2.5 border-t border-gray-50 transition-colors"
                    >
                        <Delete size={15} />
                        <span>Delete</span>
                    </button>
                )}
            </motion.div>
        </>
    );
}

// ── Main MessageBubble ────────────────────────────────────────────────────────

export default function MessageBubble({
    message,
    isOwn,
    allMessages,
    onReply,
    onDelete,
    isLast = false,
}: Props) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <motion.div
            //  data-message-id is what ReplyPreview uses to find this element in the DOM
            data-message-id={message.id}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={`flex w-full ${isOwn ? "justify-end" : "justify-start"}  `}
        >
            <div className="relative max-w-[72%]">
                <div
                    onClick={() => setMenuOpen((p) => !p)}
                    className={`
                        relative px-4 py-2.5 cursor-pointer select-none
                        ${isOwn
                            ? "bg-[#0E2190] text-white rounded-[18px] rounded-tr-[4px]"
                            : "bg-white text-gray-800 rounded-[18px] rounded-tl-[4px] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                        }
                    `}
                >
                    {message.replyToId && (
                        <ReplyPreview
                            replyToId={message.replyToId}
                            allMessages={allMessages}
                            isOwn={isOwn}
                        />
                    )}

                    {message.attachment && (
                        <AttachmentDisplay attachment={message.attachment} isOwn={isOwn} />
                    )}

                    {message.text && (
                        <p className="text-sm leading-relaxed break-words">{message.text}</p>
                    )}

                    <div className={`flex items-center justify-end gap-1 mt-1 ${isOwn ? "text-blue-200" : "text-gray-400"}`}>
                        <span className="text-[10px]">{formatTime(message.createdAt)}</span>
                        {isOwn && <StatusTick status={message.status} />}
                    </div>
                </div>

                <AnimatePresence>
                    {menuOpen && (
                        <ContextMenu
                            isOwn={isOwn}
                            isLast={isLast}
                            onReply={() => onReply(message)}
                            onDelete={() => onDelete(message.id)}
                            onClose={() => setMenuOpen(false)}
                        />
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}