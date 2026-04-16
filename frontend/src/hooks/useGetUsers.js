import { useEffect, useState } from "react";
import axios from "axios";
import { useAuthContext } from "../context/AuthContext";

const useGetUsers = () => {
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const { authUser } = useAuthContext();

    useEffect(() => {
        const getUsers = async () => {
            setLoading(true);
            try {
                const res = await axios.get("/api/users", {
                    headers: {
                        Authorization: `Bearer ${authUser.token}`
                    }
                });
                setUsers(res.data);
            } catch (error) {
                console.error("Error fetching users:", error);
            } finally {
                setLoading(false);
            }
        };

        if (authUser) {
            getUsers();
        }
    }, [authUser]);

    return { loading, users };
};

export default useGetUsers;
