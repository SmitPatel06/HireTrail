import { STATUSES } from "../constants";
import { useDraggable } from "@dnd-kit/core";
import { Link } from "react-router";
import { STATUSES, scoreLevel } from "../constants";

function JobCard({job, onDelete, onStatusChange}){

    const {attributes, listeners, setNodeRef, transform, isDragging} = useDraggable({id: job.id});

    const style = transform ? {
        transform: `translate(${transform.x}px, ${transform.y}px) rotate(2deg)`,
        zIndex: 1000,
        position: "relative",
    } : undefined;

    return (
        <div 
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className={`job-card ${isDragging ? "dragging" : ""}`}
        >

            <h3><Link to={`/jobs/${job.id}`} className="card-title">{job.company}</Link></h3>
            <p className="role">{job.role}</p>
            {job.matchScore != null && (<span className={`match-badge ${scoreLevel(job.matchScore)}`}>🎯 {job.matchScore}% match</span>)}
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