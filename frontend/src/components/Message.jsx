import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { useChatContext } from "../context/ChatContext";
import { Reply, Edit2 } from "lucide-react";

const Message = ({ message }) => {
    const { authUser } = useAuthContext();
    const { setReplyingTo, setEditingMessage } = useChatContext();
    const [hover, setHover] = useState(false);

    const fromMe = message.senderId === authUser._id;
    const chatClassName = fromMe ? "message-sent" : "message-received";

    const formattedTime = new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div 
            className={`message-bubble ${chatClassName}`} 
            style={{ display: 'flex', flexDirection: 'column' }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            {/* Context Actions */}
            {hover && (
                <div style={{
                    position: 'absolute',
                    top: '-15px',
                    right: fromMe ? 'auto' : '0',
                    left: fromMe ? '0' : 'auto',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.2rem',
                    display: 'flex',
                    gap: '0.5rem',
                    zIndex: 10
                }}>
                    <button 
                        onClick={() => setReplyingTo(message)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                        title="Reply"
                    >
                        <Reply size={14} />
                    </button>
                    {fromMe && (
                        <button 
                            onClick={() => setEditingMessage(message)}
                            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                            title="Edit"
                        >
                            <Edit2 size={14} />
                        </button>
                    )}
                </div>
            )}

            {/* Replying To Section */}
            {message.replyTo && (
                <div style={{ 
                    background: 'rgba(0,0,0,0.2)', 
                    padding: '0.5rem', 
                    borderRadius: 'var(--radius-sm)', 
                    marginBottom: '0.5rem',
                    fontSize: '0.8rem',
                    borderLeft: '3px solid var(--text-main)',
                    opacity: 0.8
                }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>Replying to:</span><br/>
                    {message.replyTo.message.length > 50 ? message.replyTo.message.substring(0, 50) + "..." : message.replyTo.message}
                </div>
            )}

            {/* Main Message */}
            <div>{message.message}</div>
            
            {/* Timestamp & Edited status */}
            <span className="message-time">
                {message.isEdited && <span style={{ fontStyle: 'italic', marginRight: '0.25rem' }}>(edited)</span>}
                {formattedTime}
            </span>
        </div>
    );
};

export default Message;
