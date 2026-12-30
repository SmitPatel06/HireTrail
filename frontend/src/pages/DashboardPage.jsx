import { Link } from "react-router";
import StatsBar from "../components/StatsBar";
import { motion } from "motion/react";
import CountUp from "../components/CountUp";
import { ArrowRight } from "lucide-react";
import WeeklyChart from "../components/WeeklyChart";
import FunnelChart from "../components/FunnelChart";
import { applicaitonsPerWeek, pipelineFunnel, topLocations } from "../utils/chartData";
import TopLocations from "../components/TopLocations";

function DashboardPage({jobs}){
    const interviews = jobs.filter((j) => j.status === "interview").length;
    const offers = jobs.filter((j) => j.status === "offer").length;
    const weekly = applicaitonsPerWeek(jobs);
    const funnel = pipelineFunnel(jobs);

    const locations = topLocations(jobs);

    const responseRate = jobs.length ? Math.round(((interviews + offers) / jobs.length) * 100) : 0;

    const recentJobs = [...jobs].sort((a,b) => (b.dateApplied || "").localeCompare(a.dateApplied || "")).slice(0, 5);

    const container = {
        hidden: {},
        show: {transition: {staggerChildren: 0.08}},
    };

    const item = {
        hidden: {opacity: 0, y: 16},
        show: {opacity: 1, y: 0, transition: {duration: 0.35, ease: [0.22, 1, 0.36, 1]}},
    };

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

        <motion.div className="dash-cards" variants={container} initial="hidden" animate="show">
            <motion.div className="dash-card" variants={item}>
                <span className="dash-number"><CountUp value={jobs.length} /></span>
                <span className="dash-label">Total applications</span>
            </motion.div>
        
            <motion.div className="dash-card" variants={item}>
                <span className="dash-number"><CountUp value={responseRate} suffix="%" /></span>
                <span className="dash-label">Response rate</span>
            </motion.div>
        
            <motion.div className="dash-card" variants={item}>
                <span className="dash-number"><CountUp value={offers} /></span>
                <span className="dash-label">Offers 🎉</span>
            </motion.div>

            <motion.div 
                className="charts-grid" 
                initial={{opacity: 0, y: 16}} 
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.25, ease: [0.22, 1, 0.36, 1]}}
            >
                <WeeklyChart data={weekly}/>
                <div className="charts-side">
                    <FunnelChart data={funnel}/>
                    <TopLocations data={locations} />
                </div>

            </motion.div>

        </motion.div>

            <h3>Recent applications</h3>
            <ul className="recent-list">
                {recentJobs.map((job) => (
                    <li key={job.id}>
                        <Link to={`/jobs/${job.id}`}>
                            <strong>{job.company}</strong> . {job.role}
                        </Link>
                        <span className={`badge ${job.status}`}>{job.status}</span>
                    </li>
                ))}
            </ul>

            <Link to="/board" className="btn"> Open Board <ArrowRight size={16} /></Link>
        </div>
    );
}

export default DashboardPage;