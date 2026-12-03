import { STATUSES } from "../constants";

function JobCard({job, onDelete, onStatusChange}){

    return (
        <div className="job-card">
            <h3>{job.company}</h3>
            <p className="role">{job.role}</p>
            {job.location && <p className="meta"> 📍 {job.location}</p>}
            {job.dateApplied && <p className="meta">📅 {job.dateApplied}</p>}
            {job.jobLink && (
                <a href={job.jobLink} target="_blank" rel="noopener noreferrer" className="job-link">View Posting ↗️</a>
            )}

            <div className="card-actions">
                <select value={job.status} onChange={(e) => onStatusChange(job.id, e.target.value)}>
                    {STATUSES.map((status) => (
                        <option key={status.key} value={status.key}>
                            {status.label}
                        </option>
                    ))}
                </select>

            <button onClick={() => onDelete(job.id)}>Delete</button>


            </div>
        </div>
    );
}

export default JobCard;