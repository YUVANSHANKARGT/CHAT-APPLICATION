import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext";
import { useChatContext } from "../context/ChatContext";

const useListenMessages = () => {
    const { socket } = useSocketContext();
    const { messages, setMessages, selectedUser, unreadMessages, setUnreadMessages } = useChatContext();

    useEffect(() => {
        socket?.on("newMessage", (newMessage) => {
            if (selectedUser && newMessage.senderId === selectedUser._id) {
                setMessages([...messages, newMessage]);
            } else {
                setUnreadMessages((prev) => ({
                    ...prev,
                    [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1
                }));
            }
        });

        socket?.on("editedMessage", (editedMessage) => {
            if (selectedUser && editedMessage.senderId === selectedUser._id) {
                const updated = messages.map(msg => msg._id === editedMessage._id ? editedMessage : msg);
                setMessages(updated);
            }
        });

        return () => {
            socket?.off("newMessage");
            socket?.off("editedMessage");
        };
    }, [socket, setMessages, messages, selectedUser, setUnreadMessages]);
};

export default useListenMessages;
