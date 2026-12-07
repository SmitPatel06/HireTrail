import { Link } from "react-router";

function NotFoundPage(){
    return(
        <div className="empty-page">
            <h2>404 : Page not found ❌</h2>
            <Link to="/" className="btn">Go to Dashboard</Link>
        </div>
    );
}

export default NotFoundPage;