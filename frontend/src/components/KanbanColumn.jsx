import JobCard from "./JobCard";
import { useDroppable } from "@dnd-kit/core";
import { motion } from "motion/react";

function KanbanColumn({status, jobs, onDelete, onStatusChange}){
    const {setNodeRef, isOver} = useDroppable({id: status.key});
    
    return(
        <div ref={setNodeRef} data-status={status.key} className={`column ${isOver ? "column-over" : ""}`}>
            <div className="column-header">
                <span className="column-title">
                    <span className="status-dot" />
                    {status.label}
                </span>
                <span className="count">{jobs.length}</span>
            </div>

            {jobs.length === 0 ? (
                <p className="empty">{status.empty || "Drop jobs here"}</p>
            ) : (
                jobs.map((job, index) => (
                    <motion.div
                        key={job.id}
                        layout="position"
                        initial={{opacity: 0, scale: 0.95}}
                        animate={{opacity: 1, scale: 1}}
                        transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                            delay: Math.min(index, 6) * 0.04,
                            layout: {duration: 0.25, ease: [0.22, 1, 0.36, 1]},
                        }}
                    >
                        <JobCard job={job} onDelete={onDelete} onStatusChange={onStatusChange} />
                    </motion.div>
                ))
            )}

        </div>
    );
}

export default KanbanColumn;