import { useState } from "react";
import { Search } from "lucide-react";
import useGetUsers from "../hooks/useGetUsers";
import { useChatContext } from "../context/ChatContext";
import { useSocketContext } from "../context/SocketContext";

const Sidebar = () => {
    const [search, setSearch] = useState("");
    const { users } = useGetUsers();
    const { selectedUser, setSelectedUser, unreadMessages, setUnreadMessages } = useChatContext();
    const { onlineUsers } = useSocketContext();

    const handleSelectUser = (user) => {
        setSelectedUser(user);
        setUnreadMessages(prev => {
            const updated = { ...prev };
            delete updated[user._id];
            return updated;
        });
    };

    const filteredUsers = users.filter((user) =>
        user.username.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="search-container">
                    <Search className="search-icon" size={18} />
                    <input
                        type="text"
                        placeholder="Search users..."
                        className="search-input"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>
            <div className="user-list">
                {filteredUsers.map((user) => {
                    const isSelected = selectedUser?._id === user._id;
                    const isOnline = onlineUsers.includes(user._id);

                    return (
                        <div
                            key={user._id}
                            className={`user-item ${isSelected ? "active" : ""}`}
                            onClick={() => handleSelectUser(user)}
                            style={{ position: 'relative' }}
                        >
                            <div className="avatar-container">
                                <img src={user.profilePic} alt="avatar" className="avatar" />
                                {isOnline && <span className="online-indicator"></span>}
                            </div>
                            <div className="user-info">
                                <span className="user-name">{user.username}</span>
                                <span className="user-status">{isOnline ? "Online" : "Offline"}</span>
                            </div>
                            {unreadMessages[user._id] > 0 && (
                                <div style={{
                                    background: 'var(--danger)',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '22px',
                                    height: '22px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    position: 'absolute',
                                    right: '1.5rem',
                                    boxShadow: '0 0 10px rgba(239, 68, 68, 0.4)'
                                }}>
                                    {unreadMessages[user._id]}
                                </div>
                            )}
                        </div>
                    );
                })}
                {filteredUsers.length === 0 && (
                    <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>
                        No users found
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
