import { useEffect, useRef } from "react";
import Message from "./Message";
import MessageInput from "./MessageInput";
import { useChatContext } from "../context/ChatContext";
import useGetMessages from "../hooks/useGetMessages";
import useListenMessages from "../hooks/useListenMessages";
import { MessageSquareOff } from "lucide-react";
import { useAuthContext } from "../context/AuthContext";

const ChatContainer = () => {
    const { selectedUser, setSelectedUser } = useChatContext();
    const { loading, messages } = useGetMessages();
    useListenMessages();
    const lastMessageRef = useRef();

    useEffect(() => {
        setTimeout(() => {
            lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }, [messages]);

    // Cleanup default selected on unmount
    useEffect(() => {
        return () => setSelectedUser(null);
    }, [setSelectedUser]);

    if (!selectedUser) {
        return <NoChatSelected />;
    }

    return (
        <div className="chat-container">
            <div className="chat-header">
                <div className="header-user-info">
                    <img src={selectedUser.profilePic} alt="avatar" className="avatar" style={{width: '36px', height: '36px'}} />
                    <span className="user-name">{selectedUser.username}</span>
                </div>
            </div>

            <div className="messages-list">
                {!loading && messages.length > 0 && messages.map((message) => (
                    <div key={message._id} ref={lastMessageRef} style={{ display: 'flex', flexDirection: 'column' }}>
                        <Message message={message} />
                    </div>
                ))}
                
                {loading && <div style={{textAlign: 'center', color: 'var(--text-muted)'}}>Loading messages...</div>}
                
                {!loading && messages.length === 0 && (
                    <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>Send a message to start the conversation</p>
                )}
            </div>

            <MessageInput />
        </div>
    );
};

export default ChatContainer;

const NoChatSelected = () => {
    const { authUser } = useAuthContext();
    return (
        <div className="empty-chat">
            <MessageSquareOff size={64} style={{ opacity: 0.5, color: 'var(--primary)' }} />
            <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                    Welcome 👋 {authUser.username} ❄
                </p>
                <p>Select a chat to start messaging</p>
            </div>
        </div>
    );
};
