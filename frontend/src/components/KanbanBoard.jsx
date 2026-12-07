import {
    DndContext,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import KanbanColumn from "./KanbanColumn";

function KanbanBoard({columns, jobs, onDelete, onStatusChange}) {

    const sensors = useSensors(useSensor(PointerSensor, {activationConstraint: {distance: 5}}));

    const handleDragEnd = (event) => {
        const{active, over} = event;
        if(!over) return;

        const job = jobs.find((j) => j.id === active.id);
        const newStatus = over.id;

        if(job && job.status !== newStatus){
            onStatusChange(job.id, newStatus);
        }
    };

    return(
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>    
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
        </DndContext>
    );
}

export default KanbanBoard;