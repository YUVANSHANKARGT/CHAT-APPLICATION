import { useState } from "react";
import { X, Camera, Save } from "lucide-react";
import { useAuthContext } from "../context/AuthContext";
import useUpdateProfile from "../hooks/useUpdateProfile";

const ProfileModal = ({ onClose }) => {
    const { authUser } = useAuthContext();
    const { updateProfile, loading } = useUpdateProfile();
    
    const [inputs, setInputs] = useState({
        username: authUser.username || "",
        about: authUser.about || "Hey there! I am using this app.",
        profilePic: authUser.profilePic || "",
    });

    const [previewSelected, setPreviewSelected] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                setInputs({ ...inputs, profilePic: reader.result });
                setPreviewSelected(true);
            };
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { success } = await updateProfile(inputs);
        if (success) {
            onClose();
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            animation: 'popIn 0.3s ease'
        }}>
            <div className="glass-panel" style={{
                width: '90%',
                maxWidth: '450px',
                padding: '2rem',
                position: 'relative'
            }}>
                <button 
                    onClick={onClose}
                    style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                    <X size={24} />
                </button>

                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', fontWeight: 600 }}>My Profile</h2>

                <form className="auth-form" onSubmit={handleSubmit}>
                    
                    {/* Avatar Upload */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                        <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                            <img 
                                src={inputs.profilePic} 
                                alt="avatar" 
                                style={{
                                    width: '100px', 
                                    height: '100px', 
                                    borderRadius: '50%', 
                                    objectFit: 'cover',
                                    border: '3px solid var(--primary)',
                                    opacity: previewSelected ? 0.9 : 1
                                }} 
                            />
                            <label style={{
                                position: 'absolute',
                                bottom: '0',
                                right: '0',
                                background: 'var(--bg-input)',
                                border: '1px solid var(--primary)',
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
                            }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                                <Camera size={16} color="white" />
                                <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            value={inputs.username}
                            onChange={(e) => setInputs({ ...inputs, username: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">About</label>
                        <textarea 
                            className="form-input" 
                            value={inputs.about}
                            onChange={(e) => setInputs({ ...inputs, about: e.target.value })}
                            rows={3}
                            style={{ resize: 'none', fontFamily: 'inherit' }}
                        />
                    </div>

                    <button type="submit" className="btn" style={{ marginTop: '1rem' }} disabled={loading}>
                        {loading ? "Saving..." : <><Save size={18} /> Save Changes</>}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProfileModal;
