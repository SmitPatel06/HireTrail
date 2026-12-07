import { Link, NavLink } from "react-router";

function Navbar(){
    return(
        <nav className="navbar">
            <Link to="/" className="logo">HireTrail 🚀</Link>
            <div className="nav-links">
                <NavLink to="/" end>Dashboard</NavLink>
                <NavLink to="/board">Board</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;