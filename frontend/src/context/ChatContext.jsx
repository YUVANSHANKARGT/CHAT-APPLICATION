import { createContext, useContext, useState } from "react";

export const ChatContext = createContext();

export const useChatContext = () => {
    return useContext(ChatContext);
};

export const ChatContextProvider = ({ children }) => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [unreadMessages, setUnreadMessages] = useState({});
    const [replyingTo, setReplyingTo] = useState(null);
    const [editingMessage, setEditingMessage] = useState(null);

    return (
        <ChatContext.Provider value={{ 
            selectedUser, setSelectedUser, 
            messages, setMessages, 
            unreadMessages, setUnreadMessages,
            replyingTo, setReplyingTo,
            editingMessage, setEditingMessage
        }}>
            {children}
        </ChatContext.Provider>
    );
};
