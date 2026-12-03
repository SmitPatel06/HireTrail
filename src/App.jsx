import { useState, useEffect } from "react";
import initialJobs from "./Data/initialJobs";
import AddJobForm from "./components/AddJobForm";
import { STATUSES } from "./constants";
import StatsBar from "./components/StatsBar";
import ToolBar from "./components/ToolBar";
import KanbanBoard from "./components/KanbanBoard";


function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("hiretrail-jobs");
    return saved ? JSON.parse(saved) : initialJobs;
  });
   

  const[hideRejected, setHideRejected] = useState(() => {
    const hidden = localStorage.getItem("hiretrail-hide-rejected");
    return hidden ? JSON.parse(hidden) : false;
  });

  
  const [sortedOrder, setSortedOrder] = useState(() => {
    const sorted = localStorage.getItem("hiretrail-sort");
    return sorted ? JSON.parse(sorted) : "newest";
  });



  useEffect(() => {
    localStorage.setItem("hiretrail-jobs", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem("hiretrail-hide-rejected", JSON.stringify(hideRejected));
  }, [hideRejected]);

  useEffect(() => {
    localStorage.setItem("hiretrail-sorted", JSON.stringify(sortedOrder));
  }, [sortedOrder]);

  

  const sortedJobs = [...jobs].sort((a,b) => 
    sortedOrder === "newest" 
      ? (b.dateApplied || "").localeCompare(a.dateApplied || "")
      : (a.dateApplied || "").localeCompare(b.dateApplied || "") 
  );

  const columns = hideRejected ? STATUSES.filter((status) => status.key !== "rejected") : STATUSES;

 

  // deleting the job
  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const addJob = (formData) => {
    setJobs([{...formData, id: Date.now()}, ...jobs]);
  };

  // changing status
  const updateStatus = (id, newStatus) => {
    setJobs(jobs.map((job) => (job.id === id ? {...job, status: newStatus} : job)));
  };



  return (
    <div className="app">
      <header className="app-header">
        <h1>HireTrail 🚀</h1>
        <p>Track every application. Land the job.</p>
      </header>

      <StatsBar jobs={jobs}/>

      <div className="layout">
        <aside>
          <AddJobForm onAdd={addJob}/>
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
            onDelete={deleteJob}
            onStatusChange={updateStatus}
          />
        </main>

      </div>
      
    </div>
  );
}

export default App;