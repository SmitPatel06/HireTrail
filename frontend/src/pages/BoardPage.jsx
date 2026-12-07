import { useState, useEffect } from "react";
import { STATUSES } from "../constants";
import AddJobForm from "../components/AddJobForm";
import ToolBar from "../components/ToolBar";
import KanbanBoard from "../components/KanbanBoard";

function BoardPage({jobs, onAdd, onDelete, onUpdate}){
    const [hideRejected, setHideRejected] = useState(() => {
        const saved = localStorage.getItem("hiretrail-hide-rejected");
        return saved ? JSON.parse(saved) : false;
    });

    const [sortedOrder, setSortedOrder] = useState(() => {
        const saved = localStorage.getItem("hiretrail-sort");
        return saved ? JSON.parse(saved) : "newest";
    });

    useEffect(() => {
        localStorage.setItem("hiretrail-hide-rejected", JSON.stringify(hideRejected));
    }, [hideRejected]);

    useEffect(() => {
        localStorage.setItem("hiretrail-sort", JSON.stringify(sortedOrder));
    }, [sortedOrder]);

    const sortedJobs = [...jobs].sort((a, b) => 
        sortedOrder === "newest"
        ? (b.dateApplied || "").localeCompare(a.dateApplied || "")
        : (a.dateApplied || "").localeCompare(b.dateApplied || "")
    );

    const columns = hideRejected ? STATUSES.filter((s) => s.key !== "rejected") : STATUSES;

    return(
        <div className="layout">
            <aside>
                <AddJobForm onAdd={onAdd} />
            </aside>

            <main>
                <ToolBar
                    hideRejected={hideRejected}
                    setHideRejected={setHideRejected}
                    sortedOrder={sortedOrder}
                    setSortedOrder={setSortedOrder}
                />

                <KanbanBoard 
                    columns={columns}
                    jobs={sortedJobs}
                    onDelete={onDelete}
                    onStatusChange={(id, status) => onUpdate(id, {status})}
                />
            </main>
        </div>
    );
}

export default BoardPage;