import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar(){

    const {user, logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return(
        <nav className="navbar">
            <Link to="/" className="logo">HireTrail 🚀</Link>

            {user?(
                <div className="nav-links"> 
                    <NavLink to="/" end>Dashboard</NavLink>
                    <NavLink to="/board">Board</NavLink>
                    <NavLink to="/profile">Profile</NavLink>
                    <span className="nav-user">{user.email}</span>
                    <button className="nav-logout" onClick={handleLogout}>Log Out</button>
                </div>
            
            ) : (
                <div className="nav-links">
                    <NavLink to="/login">Log in</NavLink>
                    <NavLink to="/register">Sign up</NavLink>
                </div>
            )}
        </nav>
    );
}

export default Navbar;