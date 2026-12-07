function ToolBar({hideRejected, setHideRejected, sortedOrder, setSortedOrder}){
    return (
        <div className="toolbar">
            <label>
                <input type="checkbox" checked={hideRejected} onChange={(e) => setHideRejected(e.target.checked)} />
                Hide Rejected
            </label>

            <select value={sortedOrder} onChange={(e) => setHideRejected(e.target.value)}>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
            </select>
        </div>
    );
}

export default ToolBar;