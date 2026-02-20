import type {
    sendMessageRequest,
    ConversationResponse,
    MessagesResponse,
    SendMessageResponse,
} from "@/interface/chat_type";
import getConversationMock from "@/mock_apis/chat/get_conversation.json";
import getMessagesMock from "@/mock_apis/chat/get_messages.json";

// ─────────────────────────────────────────────────────────────────────────────
// In-memory message store — simulates a shared database for BOTH user and manager.
// When running for real: delete all of this and use your actual API endpoints.
// Both ChatWindows (user + manager) call the same service functions, so any
// message sent by either side gets written here and picked up by polling.
// ─────────────────────────────────────────────────────────────────────────────
let _messageStore: Record<string, import("@/interface/chat_type").Message[]> = {};

function getStore(conversationId: string) {
    if (!_messageStore[conversationId]) {
        _messageStore[conversationId] = [];
    }
    return _messageStore[conversationId];
}

// ━━━ GET: Fetch conversation details ━━━
export const getConversation = async (conversationId?: string): Promise<ConversationResponse> => {
    try {
        // TODO: Replace with real API call
        // const response = await fetch(`/api/chat/conversation/${conversationId}`, {
        //   headers: { 'Authorization': `Bearer ${token}` },
        // });
        // if (!response.ok) throw new Error('Failed to fetch conversation');
        // return await response.json();

        await new Promise((r) => setTimeout(r, 500));
        return getConversationMock as ConversationResponse;
    } catch (error) {
        console.error("Error fetching conversation:", error);
        throw error;
    }
};

// ━━━ GET: Fetch ALL messages (initial load) ━━━
export const getMessages = async (conversationId: string): Promise<MessagesResponse> => {
    try {
        // TODO: Replace with real API call
        // const response = await fetch(`/api/chat/messages?conversationId=${conversationId}`, {
        //   headers: { 'Authorization': `Bearer ${token}` },
        // });
        // if (!response.ok) throw new Error('Failed to fetch messages');
        // return await response.json();

        await new Promise((r) => setTimeout(r, 500));

        // Seed the store with mock data on first load
        const store = getStore(conversationId);
        if (store.length === 0) {
            const mock = getMessagesMock as MessagesResponse;
            store.push(...mock.data);
        }

        return { success: true, data: [...store] };
    } catch (error) {
        console.error("Error fetching messages:", error);
        throw error;
    }
};

// ━━━ GET: Poll for NEW messages since a given timestamp ━━━
// This is what the polling loop calls every few seconds.
// In production: GET /api/chat/messages?conversationId=X&since=ISO_TIMESTAMP
export const getNewMessages = async (
    conversationId: string,
    since: string // ISO timestamp — only return messages newer than this
): Promise<MessagesResponse> => {
    try {
        // TODO: Replace with real API call
        // const response = await fetch(
        //   `/api/chat/messages?conversationId=${conversationId}&since=${encodeURIComponent(since)}`,
        //   { headers: { 'Authorization': `Bearer ${token}` } }
        // );
        // if (!response.ok) throw new Error('Failed to poll messages');
        // return await response.json();

        // Mock: return only messages newer than `since`
        await new Promise((r) => setTimeout(r, 200));
        const store = getStore(conversationId);
        const sinceDate = new Date(since).getTime();
        const newMsgs = store.filter((m) => new Date(m.createdAt).getTime() > sinceDate);

        return { success: true, data: newMsgs };
    } catch (error) {
        console.error("Error polling messages:", error);
        throw error;
    }
};

// ━━━ POST: Send a message ━━━
export const sendMessage = async (data: sendMessageRequest): Promise<SendMessageResponse> => {
    try {
        // TODO: Replace with real API call
        // const response = await fetch('/api/chat/send', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        //   body: JSON.stringify(data),
        // });
        // if (!response.ok) throw new Error('Failed to send message');
        // return await response.json();

        console.log("Sending message:", { ...data, attachment: data.attachment ? "[file]" : null });
        await new Promise((r) => setTimeout(r, 400));

        const newMessage: import("@/interface/chat_type").Message = {
            id: `msg_${Date.now()}`,
            conversationId: data.conversationId ?? "conversation_12345",
            senderId: data.senderId,
            senderRole: data.senderRole,
            text: data.text,
            attachment: data.attachment ?? null,
            replyToId: data.replyToId ?? null,
            createdAt: new Date().toISOString(),
            status: "sent",
        };

        //  Write to shared in-memory store so the OTHER side sees it on next poll
        const store = getStore(newMessage.conversationId);
        store.push(newMessage);

        return { success: true, data: newMessage };
    } catch (error) {
        console.error("Error sending message:", error);
        throw error;
    }
};

// ━━━ DELETE: Delete a message ━━━
export const deleteMessage = async (messageId: string, conversationId: string): Promise<{ success: boolean }> => {
    try {
        // TODO: Replace with real API call
        // const response = await fetch(`/api/chat/messages/${messageId}`, {
        //   method: 'DELETE',
        //   headers: { 'Authorization': `Bearer ${token}` },
        // });
        // if (!response.ok) throw new Error('Failed to delete message');
        // return await response.json();

        const store = getStore(conversationId);
        const idx = store.findIndex((m) => m.id === messageId);
        if (idx !== -1) store.splice(idx, 1);

        return { success: true };
    } catch (error) {
        console.error("Error deleting message:", error);
        throw error;
    }
};

// ━━━ PATCH: Close a conversation (manager only) ━━━
export const closeConversation = async (conversationId: string): Promise<{ success: boolean }> => {
    try {
        // TODO: Replace with real API call
        // const response = await fetch(`/api/chat/conversation/${conversationId}/close`, {
        //   method: 'PATCH',
        //   headers: { 'Authorization': `Bearer ${token}` },
        // });
        // if (!response.ok) throw new Error('Failed to close conversation');
        // return await response.json();

        await new Promise((r) => setTimeout(r, 300));
        return { success: true };
    } catch (error) {
        console.error("Error closing conversation:", error);
        throw error;
    }
};

// ━━━ PATCH: Mark messages as read ━━━
export const markAsRead = async (conversationId: string): Promise<{ success: boolean }> => {
    try {
        // TODO: Replace with real API call
        // const response = await fetch(`/api/chat/conversation/${conversationId}/read`, {
        //   method: 'PATCH',
        //   headers: { 'Authorization': `Bearer ${token}` },
        // });
        // if (!response.ok) throw new Error('Failed to mark as read');
        // return await response.json();

        await new Promise((r) => setTimeout(r, 300));
        return { success: true };
    } catch (error) {
        console.error("Error marking as read:", error);
        throw error;
    }
};