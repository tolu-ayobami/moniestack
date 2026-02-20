
export type Message = {
    id: string;
    conversationId: string;
    senderId: string;
    senderRole: "user" | "manager";
    text: string;
    attachment?: string | null;
    replyToId?: string | null;
    createdAt: string;
    status: "sent" | "delivered" | "read";
};


export interface AccountManager {
    id: string;
    name: string;
    avatar: string;
    status: "online" | "offline";
}


export interface Conversation {
    conversationId: string;
    accountManager: AccountManager;
    loanReference: string;
    status: "open" | "closed";
    unreadCount: number;
    lastMessage: string;
    lastMessageAt: string;
}

// ━━━ API Request Types ━━━
export interface sendMessageRequest {
    conversationId?: string;
    text: string;
    senderId: string;
    senderRole: "manager" | "user";
    attachment?: string | null;
    replyToId?: string | null;
}


export interface ConversationResponse {
    success: boolean;
    data: Conversation;
}

export interface MessagesResponse {
    success: boolean;
    data: Message[];
}

export interface SendMessageResponse {
    success: boolean;
    data: Message;
}