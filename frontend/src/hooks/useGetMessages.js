import { useEffect, useState } from "react";
import axios from "axios";
import { useAuthContext } from "../context/AuthContext";
import { useChatContext } from "../context/ChatContext";

const useGetMessages = () => {
    const [loading, setLoading] = useState(false);
    const { messages, setMessages, selectedUser } = useChatContext();
    const { authUser } = useAuthContext();

    useEffect(() => {
        const getMessages = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`/api/messages/${selectedUser._id}`, {
                    headers: {
                        Authorization: `Bearer ${authUser.token}`
                    }
                });
                setMessages(res.data);
            } catch (error) {
                console.error("Error fetching messages:", error);
            } finally {
                setLoading(false);
            }
        };

        if (selectedUser?._id) {
            getMessages();
        }
    }, [selectedUser?._id, setMessages, authUser]);

    return { loading, messages };
};

export default useGetMessages;
