import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import axios from "axios";

const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const { setAuthUser } = useAuthContext();

    const login = async (username, password) => {
        setLoading(true);
        try {
            const res = await axios.post("/api/auth/login", { username, password });
            const data = res.data;
            
            // localstorage
            localStorage.setItem("chat-user", JSON.stringify(data));
            // context
            setAuthUser(data);
        } catch (error) {
            alert(error.response?.data?.error || "Login Failed");
        } finally {
            setLoading(false);
        }
    };

    return { loading, login };
};

export default useLogin;
