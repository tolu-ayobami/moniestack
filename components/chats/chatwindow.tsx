"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { getConversation, getMessages, getNewMessages, deleteMessage } from "@/services/chat";
import ChatHeader from "@/components/chats/chatheader";
import MessageBubble from "@/components/chats/messageburble";
import ChatInput from "@/components/chats/chatinput";
import EmptyState from "@/components/chats/emtpy";
import { Message, Conversation } from "@/interface/chat_type";
import { motion } from "framer-motion";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

interface Props {
    conversationId: string;
    viewerRole: "user" | "manager";
}

// How often to poll for new messages (milliseconds)
const POLL_INTERVAL = 3000;

export default function ChatWindow({ conversationId, viewerRole }: Props) {
    const [conversation, setConversation] = useState<Conversation | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [replyingTo, setReplyingTo] = useState<Message | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Track the timestamp of the latest message we have, so polling only fetches newer ones
    const lastMessageTimeRef = useRef<string>(new Date(0).toISOString());
    const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
        messagesEndRef.current?.scrollIntoView({ behavior });
    }, []);

    // ── Initial load ────────────────────────────────────────────────────────
    useEffect(() => {
        const load = async () => {
            const [convRes, msgRes] = await Promise.all([
                getConversation(conversationId),
                getMessages(conversationId),
            ]);
            setConversation(convRes.data);
            if (msgRes.success && msgRes.data.length > 0) {
                setMessages(msgRes.data);

                const latest = msgRes.data.reduce((a, b) =>
                    a.createdAt > b.createdAt ? a : b
                );
                lastMessageTimeRef.current = latest.createdAt;
            }
        };
        load();
    }, [conversationId]);

    // ── Polling: fetch new messages every POLL_INTERVAL ms ─────────────────
    // When your backend has WebSockets, replace this block with a socket listener.
    // The logic inside (append new messages, update lastMessageTimeRef) stays the same.
    useEffect(() => {
        if (!conversation) return;

        pollTimerRef.current = setInterval(async () => {
            try {
                const res = await getNewMessages(conversationId, lastMessageTimeRef.current);
                if (res.success && res.data.length > 0) {
                    setMessages((prev) => {
                        // Avoid duplicates (in case of race conditions)
                        const existingIds = new Set(prev.map((m) => m.id));
                        const fresh = res.data.filter((m) => !existingIds.has(m.id));
                        if (fresh.length === 0) return prev;

                        // Update the latest timestamp
                        const newest = fresh.reduce((a, b) =>
                            a.createdAt > b.createdAt ? a : b
                        );
                        lastMessageTimeRef.current = newest.createdAt;

                        return [...prev, ...fresh];
                    });
                }
            } catch {
                // Silently ignore poll errors — will retry next interval
            }
        }, POLL_INTERVAL);

        return () => {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
        };
    }, [conversationId, conversation]);

    // ── Scroll on new messages ──────────────────────────────────────────────
    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    // ── Scroll when input grows (attachment / reply bar added) ──────────────
    useEffect(() => {
        const handleResize = () => scrollToBottom("smooth");
        window.addEventListener("chat-input-resize", handleResize);
        return () => window.removeEventListener("chat-input-resize", handleResize);
    }, [scrollToBottom]);

    // ── Message sent: append immediately (optimistic) ───────────────────────
    const handleMessageSent = useCallback((newMessage: Message) => {
        setMessages((prev) => [...prev, newMessage]);
        lastMessageTimeRef.current = newMessage.createdAt;
    }, []);

    // ── Delete: optimistic remove + API call ────────────────────────────────
    const handleDelete = useCallback(async (messageId: string) => {
        setMessages((prev) => prev.filter((m) => m.id !== messageId));
        try {
            await deleteMessage(messageId, conversationId);
        } catch {
            // If delete fails, you could restore the message here
            console.error("Delete failed");
        }
    }, [conversationId]);

    const antIcon = <LoadingOutlined style={{ fontSize: 32, color: "#07187A" }} spin />;

    if (!conversation) {
        return (
            <div className="h-screen flex items-center justify-center bg-monietsack-gradient">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4"
                >
                    <Spin indicator={antIcon} />
                    <p className="text-sm text-muted-foreground font-poppins">Loading messages...</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-dvh bg-moniestack-gradient">
            <div className="flex-shrink-0">
                <ChatHeader
                    name={conversation.accountManager.name}
                    avatar={conversation.accountManager.avatar}
                    status={conversation.accountManager.status}
                    loanReference={conversation.loanReference}
                    viewerRole={viewerRole}
                    conversationId={conversationId}
                />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 pb-10 flex flex-col gap-2">
                {messages.length === 0 ? (
                    <EmptyState />
                ) : (
                    messages.map((msg, index) => (
                        <MessageBubble
                            key={msg.id}
                            message={msg}
                            isOwn={msg.senderRole === viewerRole}
                            allMessages={messages}
                            onReply={setReplyingTo}
                            onDelete={handleDelete}
                            isLast={index === messages.length - 1}
                        />
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="flex-shrink-0 p-4 border-t">
                <ChatInput
                    conversationId={conversation.conversationId}
                    disabled={conversation.status === "closed"}
                    onMessageSent={handleMessageSent}
                    replyingTo={replyingTo}
                    onCancelReply={() => setReplyingTo(null)}
                    // Pass role so ChatInput sends correct senderRole
                    senderRole={viewerRole}
                />
            </div>
        </div>
    );
}