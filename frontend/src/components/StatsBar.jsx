import { STATUSES } from "../constants";

function StatsBar({jobs}) {
    return (
        <div className="stats">
            <span className="total">
                <strong>{jobs.length}</strong> applications
            </span>

            {STATUSES.map((status) => (
                <span key={status.key} className={`badge ${status.key}`}>
                    {status.label}: {jobs.filter((job) => job.status === status.key).length}
                </span>
            ))}
        </div>
    );
}

export default StatsBar;