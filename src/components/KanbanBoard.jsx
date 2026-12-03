import KanbanColumn from "./KanbanColumn";

function KanbanBoard({columns, jobs, onDelete, onStatusChange}) {
    return(
        <div className="board">
            {columns.map((status) => (
                <KanbanColumn
                    key={status.key}
                    status={status}
                    jobs={jobs.filter((job) => job.status === status.key)}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                />
            ))}
        </div>
    );
}

export default KanbanBoard;