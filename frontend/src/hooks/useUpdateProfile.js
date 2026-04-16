import { useState } from "react";
import axios from "axios";
import { useAuthContext } from "../context/AuthContext";

const useUpdateProfile = () => {
    const [loading, setLoading] = useState(false);
    const { authUser, setAuthUser } = useAuthContext();

    const updateProfile = async ({ username, about, profilePic }) => {
        setLoading(true);
        try {
            const res = await axios.put(
                "/api/users/profile",
                { username, about, profilePic },
                {
                    headers: {
                        Authorization: `Bearer ${authUser.token}`
                    }
                }
            );

            const updatedUser = { ...res.data, token: authUser.token };
            
            // update localstorage
            localStorage.setItem("chat-user", JSON.stringify(updatedUser));
            
            // update context
            setAuthUser(updatedUser);
            
            return { success: true };
        } catch (error) {
            console.error("Error updating profile:", error);
            const errorMsg = error.response?.data?.error || "Failed to update profile";
            alert(errorMsg);
            return { success: false, error: errorMsg };
        } finally {
            setLoading(false);
        }
    };

    return { updateProfile, loading };
};

export default useUpdateProfile;
