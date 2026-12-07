import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import initialJobs from "./Data/initialJobs";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import BoardPage from "./pages/BoardPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";


function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("hiretrail-jobs");
    return saved ? JSON.parse(saved) : initialJobs;
  });

  useEffect(() => {
    localStorage.setItem("hiretrail-jobs", JSON.stringify(jobs));
  }, [jobs]);

 
  // deleting job
  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  // adding job
  const addJob = (formData) => {
    setJobs([{...formData, id: Date.now()}, ...jobs]);
  };

  // updating
  const updateJob = (id, updates) => {
    setJobs(jobs.map((job) => (job.id === id ? {...job, ...updates} : job)));
  };


  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<DashboardPage jobs={jobs}/>} />
        
        <Route 
          path="/board"
          element={
            <BoardPage jobs={jobs} onAdd={addJob} onDelete={deleteJob} onUpdate={updateJob} />
          }
        />

        <Route 
          path="/jobs/:id"
          element={<JobDetailsPage jobs={jobs} onDelete={deleteJob} onUpdate={updateJob} />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      
    </div>
  );
}

export default App;