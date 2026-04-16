import { useState } from "react";
import { Link } from "react-router-dom";
import useSignup from "../hooks/useSignup";
import { UserPlus, ImagePlus } from "lucide-react";

const SignUp = () => {
    const [inputs, setInputs] = useState({
        username: "",
        password: "",
        confirmPassword: "",
        profilePic: "",
    });

    const { loading, signup } = useSignup();

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                setInputs({ ...inputs, profilePic: reader.result });
            };
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await signup(inputs);
    };

    return (
        <div className="auth-wrapper glass-panel">
            <div>
                <h1 className="auth-title">Create Account</h1>
                <p className="auth-subtitle">Join us to start real-time messaging.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
                
                <div className="form-group" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", overflow: "hidden", background: "var(--bg-input)", display: "flex", justifyContent: "center", alignItems: "center", border: "1px solid var(--border)" }}>
                        {inputs.profilePic ? (
                            <img src={inputs.profilePic} alt="preview" style={{width: "100%", height: "100%", objectFit: "cover"}} />
                        ) : (
                            <ImagePlus size={20} color="var(--text-muted)" />
                        )}
                    </div>
                    <label style={{ cursor: "pointer", background: "var(--bg-input)", padding: "0.5rem 1rem", borderRadius: "var(--radius-sm)", fontSize: "0.875rem", border: "1px solid var(--border)", transition: "all 0.2s" }} onMouseOver={(e) => e.target.style.borderColor = "var(--primary)"} onMouseOut={(e) => e.target.style.borderColor = "var(--border)"}>
                        Upload Avatar <span style={{opacity: 0.5}}>(Optional)</span>
                        <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: "none" }} />
                    </label>
                </div>

                <div className="form-group">
                    <label className="form-label">Username</label>
                    <input 
                        type="text" 
                        placeholder="Enter username" 
                        className="form-input" 
                        value={inputs.username}
                        onChange={(e) => setInputs({ ...inputs, username: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input 
                        type="password" 
                        placeholder="Enter password" 
                        className="form-input" 
                        value={inputs.password}
                        onChange={(e) => setInputs({ ...inputs, password: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Confirm Password</label>
                    <input 
                        type="password" 
                        placeholder="Confirm password" 
                        className="form-input" 
                        value={inputs.confirmPassword}
                        onChange={(e) => setInputs({ ...inputs, confirmPassword: e.target.value })}
                        required
                    />
                </div>

                <Link to='/login' className="link-text">
                    Already have an account? Login
                </Link>

                <button className="btn" disabled={loading}>
                    {loading ? "Loading..." : <><UserPlus size={18} /> Sign Up</>}
                </button>
            </form>
        </div>
    );
};

export default SignUp;
