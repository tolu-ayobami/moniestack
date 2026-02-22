"use client";

import { useRef, useState, useEffect } from "react";
import { sendMessage } from "@/services/chat";
import { Message } from "@/interface/chat_type";
import { Send, Paperclip, DocumentText, Image, CloseCircle } from "iconsax-reactjs";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
    conversationId: string;
    disabled: boolean;
    onMessageSent: (message: Message) => void;
    replyingTo: Message | null;
    onCancelReply: () => void;
    // Role-aware: "user" or "manager" — determines senderRole in the POST body
    senderRole: "user" | "manager";
}

const IMAGE_TYPES = "image/jpeg,image/png,image/gif,image/webp";
const DOC_TYPES =
    "application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain";

export default function ChatInput({
    conversationId,
    disabled,
    onMessageSent,
    replyingTo,
    onCancelReply,
    senderRole,
}: Props) {
    const [text, setText] = useState("");
    const [sending, setSending] = useState(false);
    const [attachment, setAttachment] = useState<File | null>(null);
    const [attachmentPreview, setAttachmentPreview] = useState<string | null>(null);
    const [showAttachPicker, setShowAttachPicker] = useState(false);

    const imageInputRef = useRef<HTMLInputElement>(null);
    const docInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const t = setTimeout(() => {
            window.dispatchEvent(new CustomEvent("chat-input-resize"));
        }, 50);
        return () => clearTimeout(t);
    }, [attachment, replyingTo]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAttachment(file);
        if (file.type.startsWith("image/")) {
            setAttachmentPreview(URL.createObjectURL(file));
        } else {
            setAttachmentPreview(null);
        }
        e.target.value = "";
        setShowAttachPicker(false);
    };

    const handleRemoveAttachment = () => {
        if (attachmentPreview) URL.revokeObjectURL(attachmentPreview);
        setAttachment(null);
        setAttachmentPreview(null);
    };

    const handleSend = async () => {
        if (!text.trim() && !attachment) return;
        setSending(true);
        try {
            let attachmentData: string | null = null;
            if (attachment) attachmentData = await fileToBase64(attachment);

            const result = await sendMessage({
                conversationId,
                text: text.trim(),
                // Uses the prop — "user" or "manager" — not hardcoded
                senderId: senderRole,
                senderRole,
                attachment: attachmentData,
                ...(replyingTo ? { replyToId: replyingTo.id } : {}),
            });

            if (result.success) {
                onMessageSent(result.data);
                setText("");
                handleRemoveAttachment();
                onCancelReply();
            }
        } catch (err) {
            console.error("Failed to send:", err);
        } finally {
            setSending(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
        if (e.key === "Escape" && replyingTo) onCancelReply();
    };

    return (
        <div className="border-t fixed bottom-0 left-0 right-0 bg-background px-3 pt-2 pb-3 flex flex-col gap-2">
            {/* Reply Banner */}
            <AnimatePresence>
                {replyingTo && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2 px-3 py-2 bg-[#F0F3FF] rounded-xl border-l-4 border-[#0E2190]"
                    >
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-semibold text-[#0E2190] mb-0.5">
                                Replying to{" "}
                                {replyingTo.senderRole === senderRole ? "yourself" : replyingTo.senderRole === "manager" ? "Account Manager" : "Customer"}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                                {replyingTo.attachment && !replyingTo.text ? "📎 Attachment" : replyingTo.text}
                            </p>
                        </div>
                        <button onClick={onCancelReply} className="text-gray-400 hover:text-red-400 transition-colors flex-shrink-0">
                            <CloseCircle size={18} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Attachment Preview */}
            <AnimatePresence>
                {attachment && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2 px-2 py-1.5 bg-[#F0F3FF] rounded-xl border border-[#0E2190]/20"
                    >
                        {attachmentPreview ? (
                            <img src={attachmentPreview} alt="preview" className="h-10 w-10 object-cover rounded-lg flex-shrink-0" />
                        ) : (
                            <div className="h-10 w-10 rounded-lg bg-[#0E2190]/10 flex items-center justify-center flex-shrink-0">
                                <DocumentText size={20} color="#0E2190" />
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-gray-700 truncate">{attachment.name}</p>
                            <p className="text-[10px] text-gray-400">{(attachment.size / 1024).toFixed(1)} KB</p>
                        </div>
                        <button onClick={handleRemoveAttachment} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                            <CloseCircle size={18} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Input Row */}
            <div className="flex items-center gap-2 relative">
                <input ref={imageInputRef} type="file" accept={IMAGE_TYPES} onChange={handleFileChange} className="hidden" />
                <input ref={docInputRef} type="file" accept={DOC_TYPES} onChange={handleFileChange} className="hidden" />

                {/* Attachment picker button */}
                <div className="relative">
                    <button
                        onClick={() => setShowAttachPicker((p) => !p)}
                        disabled={disabled}
                        className="text-gray-400 hover:text-[#0E2190] transition-colors disabled:opacity-40"
                    >
                        <Paperclip size={22} />
                    </button>

                    <AnimatePresence>
                        {showAttachPicker && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setShowAttachPicker(false)} />
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 6 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 6 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute bottom-full mb-2 left-0 z-50 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-48"
                                >
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400 px-4 pt-3 pb-1.5 font-semibold">Attach</p>
                                    <button
                                        onClick={() => imageInputRef.current?.click()}
                                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F0F3FF] transition-colors text-left"
                                    >
                                        <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                                            <Image size={16} color="#7c3aed" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-800">Image</p>
                                            <p className="text-[10px] text-gray-400">JPG, PNG, GIF</p>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => docInputRef.current?.click()}
                                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F0F3FF] transition-colors text-left border-t border-gray-50"
                                    >
                                        <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                                            <DocumentText size={16} color="#0E2190" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-800">Document</p>
                                            <p className="text-[10px] text-gray-400">PDF, DOC, TXT</p>
                                        </div>
                                    </button>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>

                <input
                    type="text"
                    className="flex-1 border border-gray-200 rounded-full bg-background px-4 py-2 text-sm focus:outline-none focus:border-[#0E2190] transition-colors"
                    placeholder={disabled ? "Conversation closed" : "Type a message..."}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    autoComplete="off"
                />

                <button
                    onClick={handleSend}
                    disabled={disabled || sending || (!text.trim() && !attachment)}
                    className="bg-[#0E2190] text-white p-2.5 rounded-full disabled:opacity-40 hover:bg-[#1a30b0] transition-colors flex-shrink-0"
                >
                    {sending ? (
                        <span className="block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Send size={18} />
                    )}
                </button>
            </div>
        </div>
    );
}

function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
    });
}