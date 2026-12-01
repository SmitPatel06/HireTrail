function JobCard({job, onDelete, onStatusChange}){

    return (
        <div className="job-card">
            <h2>{job.company}</h2>
            <p>{job.role}</p>
            <p> 📍 {job.location}</p>
            <p>Applied on: {job.dateApplied}</p>
            {job.jobLink && (
                <a href={job.jobLink} target="_blank" rel="noopener noreferrer" className="job-link">View Posting ↗️</a>
            )}
            <span className={`badge ${job.status}`}>{job.status}</span>

            <div className="card-actions">
                <select value={job.status} onChange={(e) => onStatusChange(job.id, e.target.value)}>
                    <option value="applied">Applied</option>
                    <option value="rejected">Rejected</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                </select>

            <button onClick={() => onDelete(job.id)}>Delete</button>


            </div>
        </div>
    );
}

export default JobCard