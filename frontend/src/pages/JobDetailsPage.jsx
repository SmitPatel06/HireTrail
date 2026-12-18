import { useParams, useNavigate, Link } from "react-router";
import { useState,useEffect } from "react";
import { STATUSES } from "../constants";

function JobDetailsPage({jobs, onDelete, onUpdate}){
    const {id} = useParams();
    const navigate = useNavigate();

    const job = jobs.find((j) => String(j.id) === id);

    const [notes, setNotes] = useState(job?.notes || "");

    useEffect(() => {
        setNotes(job?.notes || "");
    }, [job?.id]);

    if(!job){
        return(
            <div className="empty-page">
                <h2>Job Not Found....</h2>
                <Link to="/board">⬅️ Back to board</Link>
            </div>
        );
    }

    const handleDelete = () => {
        onDelete(job.id);
        navigate("/board");
    };

    return(
        <div className="details">
            <Link to="/board" className="back">⬅️ Back to board</Link>

            <div className="details-header">
                <div>
                    <h2>{job.company}</h2>
                    <p className="role">{job.role}</p>
                </div>

                <span className={`badge ${job.status}`}>{job.status}</span>
            </div>

            <div className="details-info">
                {job.location && <p>📍 {job.location}</p>}
                {job.dateApplied && <p>📅 {job.dateApplied}</p>}
                {job.lastUpdated && <p>🔄️ {job.lastUpdated}</p>}
                {job.jobLink && (
                    <a href={job.jobLink} target="_blank" rel="noopener noreferrer">View Posting ↗️</a>
                )}
            </div>

            <label className="field">
                Status

                <select value={job.status} onChange={(e) => onUpdate(job.id, {status: e.target.value})}>
                    {STATUSES.map((s) => (
                        <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                </select>
            </label>

            <label className="field">
                    Notes

                    <textarea rows={6} placeholder="Recruiter Name, Interview Questions, Salary Range..." value={notes} 
                        onChange={(e) => setNotes(e.target.value)}
                        onBlur={() => {
                            if(notes !== (job.notes || "")){
                                onUpdate(job.id, { notes });
                            }
                        }}
                        />
            </label>

            <button className="danger" onClick={handleDelete}>Delete Application</button>
        </div>
    );
}

export default JobDetailsPage;