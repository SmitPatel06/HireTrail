import { Link, NavLink, useNavigate } from "react-router";
import { LogOut, Rocket } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";

function Navbar(){

    const {user, logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return(
        <nav className="navbar">
            <Link to="/" className="logo">
                <span className="logo-mark">
                    <Rocket size={18}/>
                </span>
                HireTrail
            </Link>

            <div className="nav-links">
                {user ? (
                    <>
                        <NavLink to="/" end>Dashboard</NavLink>
                        <NavLink to="/board">Board</NavLink>
                        <NavLink to="/profile">Profile</NavLink>
                        <span className="nav-user">{user.email}</span>

                        <ThemeToggle />

                        <button className="nav-logout" onClick={handleLogout}>
                            <LogOut size={18}/>
                            Log out
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login">Log in</NavLink>
                        <NavLink to="/register">Sign up</NavLink>
                        <ThemeToggle />
                    </>
                )}
            </div>
            
        </nav>
    );
}

export default Navbar;