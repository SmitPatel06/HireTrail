import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import * as api from "./api/jobs";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import BoardPage from "./pages/BoardPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";


function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    api
      .getJobs()
      
      .then((data) => {
        if(!ignore) setJobs(data);
      })
      
      .catch((err) => {
        if(!ignore) setError(`Could not load jobs: ${err.message}`);
      })

      .finally(() => {
        if(!ignore) setLoading(false);
      });

      return () => {
        ignore = true;
      };
  }, []);

  const addJob = async (formData) => {
    const newJob = await api.createJob(formData);
    setJobs((prev) => [newJob, ...prev]);
  }

  const updateJob = async (id, updates) => {
    const previous = jobs;
    setJobs((prev) => prev.map((job) => (job.id === id ? {...job, ...updates} : job)));
  
    try{
      const saved = await api.updateJob(id, updates);
      setJobs((prev) => prev.map((job) => (job.id === id ? saved : job)));
    }

    catch (err){
      setJobs(previous);
      setError(`Could not update: ${err.message}`);
    }
  };

  const deleteJob = async (id) => {
    const previous = jobs;
    setJobs((prev) => prev.filter((job) => job.id !== id));

    try{
      await api.deleteJob(id);
    }

    catch (err){
      setJobs(previous);
      setError(`Could not delete the job: ${err.message}`);
    }
  };

  
  return (
    <div className="app">
      <Navbar />

      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={() => setError(null)}>X</button>
        </div>
      )}

      {loading ? (
        <div className="loading">
          <div className="spinner" />
          <p>Loading your applications...</p>
        </div>
      ) : (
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
      )}

      
      
    </div>
  );
}

export default App;