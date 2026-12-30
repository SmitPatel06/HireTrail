import { STATUSES, scoreLevel } from "../constants";
import { useDraggable } from "@dnd-kit/core";
import { Link } from "react-router";
import { motion } from "motion/react";
import { CalendarDays, ExternalLink, MapPin, Trash2 } from "lucide-react";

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
            
            {job.matchScore != null && (
                <motion.span 
                    key={job.matchScore}
                    className={`match-badge ${scoreLevel(job.matchScore)}`}
                    initial={{scale: 0, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    transition={{type: "spring", stiffness: 500, damping: 18}}>🎯 {job.matchScore}% match</motion.span>)}
            
            {job.location && <p className="meta"> <MapPin size={14} /> {job.location}</p>}
            {job.dateApplied && <p className="meta"><CalendarDays size={14} /> {job.dateApplied}</p>}
            {job.jobLink && (
                <a href={job.jobLink} target="_blank" rel="noopener noreferrer" className="job-link">View Posting <ExternalLink size={13} /></a>
            )}

            <div className="card-actions">
                <select value={job.status} onChange={(e) => onStatusChange(job.id, e.target.value)}>
                    {STATUSES.map((status) => (
                        <option key={status.key} value={status.key}>
                            {status.label}
                        </option>
                    ))}
                </select>

            <button className="icon-danger" onClick={() => onDelete(job.id)} aria-label={`Delete ${job.company}`} title="Delete">
                <Trash2 size={16}/>
            </button>


            </div>
        </div>
    );
}

export default JobCard;