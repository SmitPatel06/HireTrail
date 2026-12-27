function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton sk-title" />
      <div className="skeleton sk-line" />
      <div className="skeleton sk-line short" />
    </div>
  );
}

function BoardSkeleton() {
  return (
    <div className="layout" aria-busy="true" aria-label="Loading your applications">
      <aside>
        <div className="add-form">
          <div className="skeleton sk-title" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton sk-input" />
          ))}
        </div>
      </aside>

      <main>
        <div className="board">
          {[3, 2, 1, 2].map((count, col) => (
            <div key={col} className="column">
              <div className="skeleton sk-header" />
              {Array.from({ length: count }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default BoardSkeleton;