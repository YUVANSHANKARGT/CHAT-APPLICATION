import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import axios from "axios";

const useSignup = () => {
    const [loading, setLoading] = useState(false);
    const { setAuthUser } = useAuthContext();

    const signup = async ({ username, password, confirmPassword, profilePic }) => {
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        setLoading(true);
        try {
            const res = await axios.post("/api/auth/signup", {
                username,
                password,
                confirmPassword,
                profilePic,
            });
            const data = res.data;
            
            // localstorage
            localStorage.setItem("chat-user", JSON.stringify(data));
            // context
            setAuthUser(data);
        } catch (error) {
            alert(error.response?.data?.error || "Signup Failed");
        } finally {
            setLoading(false);
        }
    };

    return { loading, signup };
};

export default useSignup;
