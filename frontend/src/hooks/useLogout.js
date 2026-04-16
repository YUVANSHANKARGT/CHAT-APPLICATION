import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import axios from "axios";

const useLogout = () => {
    const [loading, setLoading] = useState(false);
    const { setAuthUser } = useAuthContext();

    const logout = async () => {
        setLoading(true);
        try {
            await axios.post("/api/auth/logout");
            localStorage.removeItem("chat-user");
            setAuthUser(null);
        } catch (error) {
            alert(error.response?.data?.error || "Logout Failed");
        } finally {
            setLoading(false);
        }
    };

    return { loading, logout };
};

export default useLogout;
