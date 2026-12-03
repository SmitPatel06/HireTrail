import JobCard from "./JobCard";

function KanbanColumn({status, jobs, onDelete, onStatusChange}){
    return(
        <div className="column">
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