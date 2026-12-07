import { Link } from "react-router";
import StatsBar from "../components/StatsBar";

function DashboardPage({jobs}){
    const interviews = jobs.filter((j) => j.status === "interview").length;
    const offers = jobs.filter((j) => j.status === "offer").length;

    const responseRate = jobs.length ? Math.round(((interviews + offers) / jobs.length) * 100) : 0;

    const recentJobs = [...jobs].sort((a,b) => (b.dateApplied || "").localeCompare(a.dateApplied || "")).slice(0, 5);

    if(jobs.length === 0){
        return(
            <div className="empty-page">
                <h2>No applications yet 😒</h2>
                <Link to="/board" className="btn">Add your first one ➡️</Link>
            </div>
        );
    }

    return(
        <div className="dashboard">
            <h2>Dashboard</h2>
            <StatsBar jobs={jobs} />

            <div className="dash-cards">
                <div className="dash-card">
                    <span className="dash-number">{jobs.length}</span>
                    <span className="dash-label">Total Applications</span>
                </div>

                <div className="dash-card">
                    <span className="dash-number">{responseRate}%</span>
                    <span className="dash-label">Response Rate</span>
                </div>

                <div className="dash-card">
                    <span className="dash-number">{offers}</span>
                    <span className="dash-label">Offers 🎉🎊</span>
                </div>
            </div>

            <h3>Recent applications</h3>
            <ul className="recent-list">
                {recentJobs.map((job) => (
                    <li key={job.id}>
                        <Link to={`/jobs/${job.id}`}>
                            <strong>{job.company}</strong> .{job.role}
                        </Link>
                        <span className={`badge ${job.status}`}>{job.status}</span>
                    </li>
                ))}
            </ul>

            <Link to="/board" className="btn">Open Board ➡️</Link>
        </div>
    );
}

export default DashboardPage;