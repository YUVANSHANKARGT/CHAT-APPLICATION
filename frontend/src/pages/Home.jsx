import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatContainer from "../components/ChatContainer";
import useLogout from "../hooks/useLogout";
import ProfileModal from "../components/ProfileModal";
import { LogOut, UserCog } from "lucide-react";

const Home = () => {
    const { logout } = useLogout();
    const [showProfile, setShowProfile] = useState(false);

    return (
        <div style={{ position: 'relative' }}>
            {/* Top Action Bar */}
            <button 
                onClick={() => setShowProfile(true)}
                className="btn-icon" 
                style={{ position: 'absolute', top: '-60px', right: '60px', background: 'var(--bg-input)' }}
                title="My Profile"
            >
                <UserCog size={20} />
            </button>
            <button 
                onClick={logout}
                className="btn-icon" 
                style={{ position: 'absolute', top: '-60px', right: '0', background: 'var(--bg-input)', color: 'var(--danger)' }}
                title="Logout"
            >
                <LogOut size={20} />
            </button>

            {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}

            {/* Main Interface */}
            <div className="chat-layout glass-panel">
                <Sidebar />
                <ChatContainer />
            </div>
        </div>
    );
};

export default Home;
