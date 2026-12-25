import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

function AuthPage({mode}){
    const isLogin = mode === "login";
    const {user, login, register} = useAuth();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    if(user){
        const from = location.state?.form?.pathname || "/";
        return <Navigate to={from} replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        try{
            if(isLogin){
                await login(email, password);
            }

            else{
                await register(email, password);
            }
        }

        catch(err){
            setError(err.message);
            setSubmitting(false);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                
                <h2>{isLogin ? "Welcome Back 👋" : "create Your Account 🚀"}</h2>
                
                <p className="auth-subtitle">
                    {isLogin ? "Log in to see your applications." : "Start tracking every applications."}
                </p>

                {error && <div className="auth-error">{error}</div>}

                <label className="field">
                    Email
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
                </label>

                <label className="field">
                    Password
                    <input type="password" required minLength={isLogin ? undefined : 8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={isLogin ? "Your Password" : "At least 8 characters"} />
                </label>

                <button type="submit" disabled={submitting}>
                    {submitting ? "Please wait..." : isLogin ? "Log In" : "Sign Up"}
                </button>

                <p className="auth-switch">
                    {isLogin ? "New Here? " : "Already have an account? "}
                    
                    <Link to={isLogin ? "/register" : "/login"}>
                        {isLogin ? "Create an account" : "Log in"}
                    </Link>

                </p>
                
            </form>
        </div>
    );
}

export default AuthPage;