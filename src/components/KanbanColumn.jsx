import JobCard from "./JobCard";
import { useDroppable } from "@dnd-kit/core";

function KanbanColumn({status, jobs, onDelete, onStatusChange}){
    const {setNodeRef, isOver} = useDroppable({id: status.key});
    
    return(
        <div ref={setNodeRef} className={`column ${isOver ? "column-over" : ""}`}>
            <div className="column-header">
                <span>{status.emoji} {status.label}</span>
                <span className="count">{jobs.length}</span>
            </div>

            {jobs.length === 0 ? (
                <p className="empty">No jobs here yet!</p>
            ) : (
                jobs.map((job) => (
                    <JobCard 
                        key={jobs.id}
                        job={job}
                        onDelete={onDelete}
                        onStatusChange={onStatusChange}
                    />
                ))
            )}

        </div>
    );
}

export default KanbanColumn;