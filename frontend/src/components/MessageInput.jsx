import { useState, useEffect, useRef } from "react";
import { Send, Smile, X } from "lucide-react";
import useSendMessage from "../hooks/useSendMessage";
import useEditMessage from "../hooks/useEditMessage";
import EmojiPicker from "emoji-picker-react";
import { useChatContext } from "../context/ChatContext";

const MessageInput = () => {
    const [message, setMessage] = useState("");
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const { sendMessage, loading: sending } = useSendMessage();
    const { editMessage, loading: editing } = useEditMessage();
    const { replyingTo, setReplyingTo, editingMessage, setEditingMessage } = useChatContext();
    const pickerRef = useRef(null);

    const loading = sending || editing;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target)) {
                setShowEmojiPicker(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [pickerRef]);

    useEffect(() => {
        if (editingMessage) {
            setMessage(editingMessage.message);
            setReplyingTo(null);
        } else if (!replyingTo) {
            setMessage("");
        }
    }, [editingMessage, setReplyingTo]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!message) return;

        if (editingMessage) {
            await editMessage(editingMessage._id, message);
            setEditingMessage(null);
            setMessage("");
        } else {
            await sendMessage(message, replyingTo?._id);
            setReplyingTo(null);
            setMessage("");
        }
        setShowEmojiPicker(false);
    };

    const handleEmojiClick = (emojiObject) => {
        setMessage((prev) => prev + emojiObject.emoji);
    };

    const cancelAction = () => {
        setReplyingTo(null);
        setEditingMessage(null);
        setMessage("");
    };

    return (
        <div className="message-input-container" style={{ position: "relative", padding: "0" }}>
            {/* Context Action Bar */}
            {(replyingTo || editingMessage) && (
                <div style={{
                    background: 'var(--bg-input)',
                    padding: '0.5rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid var(--border)',
                    fontSize: '0.85rem'
                }}>
                    <div>
                        {replyingTo && <><span style={{fontWeight:'bold', color:'var(--primary)'}}>Replying to:</span> {replyingTo.message.length > 50 ? replyingTo.message.substring(0, 50) + '...' : replyingTo.message}</>}
                        {editingMessage && <span style={{fontWeight:'bold', color:'var(--primary)'}}>Editing message</span>}
                    </div>
                    <button type="button" onClick={cancelAction} style={{background:'transparent', border:'none', color:'var(--text-muted)', cursor:'pointer'}}>
                        <X size={16} />
                    </button>
                </div>
            )}
            
            {showEmojiPicker && (
                <div ref={pickerRef} style={{ position: "absolute", bottom: "75px", left: "20px", zIndex: 50 }}>
                    <EmojiPicker onEmojiClick={handleEmojiClick} theme="dark" />
                </div>
            )}
            
            <form className="message-form" onSubmit={handleSubmit} style={{ padding: "1rem 1.5rem" }}>
                <button 
                    type="button" 
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className="btn-icon" 
                    style={{ background: "transparent", color: "var(--text-muted)" }}
                >
                    <Smile size={24} />
                </button>
                <input
                    type="text"
                    className="message-input"
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button type="submit" className="btn-icon" disabled={loading}>
                    {loading ? <span className="loading-spinner">...</span> : <Send size={20} />}
                </button>
            </form>
        </div>
    );
};

export default MessageInput;
