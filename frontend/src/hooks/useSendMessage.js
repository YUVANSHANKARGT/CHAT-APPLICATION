import { useState } from "react";
import axios from "axios";
import { useAuthContext } from "../context/AuthContext";
import { useChatContext } from "../context/ChatContext";

const useSendMessage = () => {
    const [loading, setLoading] = useState(false);
    const { messages, setMessages, selectedUser } = useChatContext();
    const { authUser } = useAuthContext();

    const sendMessage = async (message, replyToId = null) => {
        setLoading(true);
        try {
            const res = await axios.post(
                `/api/messages/send/${selectedUser._id}`,
                { message, replyToId },
                {
                    headers: {
                        Authorization: `Bearer ${authUser.token}`
                    }
                }
            );
            setMessages([...messages, res.data]);
        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setLoading(false);
        }
    };

    return { sendMessage, loading };
};

export default useSendMessage;
