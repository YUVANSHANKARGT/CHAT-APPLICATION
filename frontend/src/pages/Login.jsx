import { useState } from "react";
import { Link } from "react-router-dom";
import useLogin from "../hooks/useLogin";
import { LogIn } from "lucide-react";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const { loading, login } = useLogin();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await login(username, password);
    };

    return (
        <div className="auth-wrapper glass-panel">
            <div>
                <h1 className="auth-title">Welcome Back</h1>
                <p className="auth-subtitle">Log in to continue chatting in real-time.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Username</label>
                    <input 
                        type="text" 
                        placeholder="Enter your username" 
                        className="form-input" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input 
                        type="password" 
                        placeholder="Enter your password" 
                        className="form-input" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <Link to='/signup' className="link-text">
                    Don't have an account? Sign up
                </Link>

                <button className="btn" disabled={loading}>
                    {loading ? "Loading..." : <><LogIn size={18} /> Login</>}
                </button>
            </form>
        </div>
    );
};

export default Login;
