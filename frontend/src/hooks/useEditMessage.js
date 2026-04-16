import { useState } from "react";
import axios from "axios";
import { useAuthContext } from "../context/AuthContext";
import { useChatContext } from "../context/ChatContext";

const useEditMessage = () => {
    const [loading, setLoading] = useState(false);
    const { messages, setMessages } = useChatContext();
    const { authUser } = useAuthContext();

    const editMessage = async (messageId, newContent) => {
        setLoading(true);
        try {
            const res = await axios.put(
                `/api/messages/edit/${messageId}`,
                { message: newContent },
                {
                    headers: {
                        Authorization: `Bearer ${authUser.token}`
                    }
                }
            );
            
            // replace in local state immediately
            const updatedMessages = messages.map(msg => 
                msg._id === messageId ? res.data : msg
            );
            setMessages(updatedMessages);
        } catch (error) {
            console.error("Error editing message:", error);
        } finally {
            setLoading(false);
        }
    };

    return { editMessage, loading };
};

export default useEditMessage;
