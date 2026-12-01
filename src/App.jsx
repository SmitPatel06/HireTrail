import { useState, useEffect } from "react";
import JobCard from "./components/JobCard";
import AddJobForm from "./components/AddJobForm";

const initialJobs = [
  { id: 1, company: "Shopify", role: "Frontend Dev", status: "applied", location: "Toronto, ON", dateApplied:"2026-11-25", jobLink: "https://www.shopify.com/careers" },
  { id: 2, company: "RBC", role: "Full Stack Dev", status: "interview", location: "Toronto, ON", dateApplied:"2026-11-30", jobLink: "https://jobs.rbc.com/ca/en" },
  { id: 3, company: "Wealthsimple", role: "React Dev", status: "rejected", location: "Vancouver, BC", dateApplied:"2026-11-11", jobLink: "https://www.wealthsimple.com/en-ca/careers" },
  { id: 4, company: "Amazon", role: "SWE", status: "applied", location: "Toronto, ON", dateApplied:"2026-11-20", jobLink: "https://hiring.amazon.ca/" },
  { id: 5, company: "Deloitte", role: "Web Developer", status: "interview", location: "Vancouver, BC", dateApplied:"2026-11-21", jobLink: "https://careers.deloitte.ca/" },
  { id: 6, company: "Google", role: "Data Scientist", status: "offer", location: "Toronto, ON", dateApplied:"2026-11-23", jobLink: "https://www.google.com/about/careers/applications/jobs/results" },
];

function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("hiretrail-jobs");
    return saved ? JSON.parse(saved) : initialJobs;
  });
   

  const[hideRejected, setHideRejected] = useState(() => {
    const hidden = localStorage.getItem("hiretrail-hide-rejected");
    return hidden ? JSON.parse(hidden) : false;
  });

  // const [sortedOrder, setSortedOrder] = useState("newest");
  
  const [sortedOrder, setSortedOrder] = useState(() => {
    const sorted = localStorage.getItem("hiretrail-sorted");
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

  
  const visibleJobs = hideRejected ? jobs.filter((job) => job.status !== "rejected") : jobs;

  const sortedJobs = [...visibleJobs].sort((a,b) => 
    sortedOrder === "newest" 
      ? (b.dateApplied || "").localeCompare(a.dateApplied || "")
      : (a.dateApplied || "").localeCompare(b.dateApplied || "") 
  );


  const statuses = ["applied", "interview", "offer", "rejected"];

 

  // deleting the job
  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const addJob = (formData) => {
    const newJob = {...formData, id: Date.now()};
    setJobs([newJob, ...jobs]);
  };

  // changing status
  const updateStatus = (id, newStatus) => {
    setJobs(
      jobs.map((job) => 
        job.id === id ? {...job, status: newStatus} : job
      )
    );
  };



  return (
    <div>
      <h1>HireTrail 🚀</h1>
      <p>Track every application. Land the job.</p>
      <p>You have <strong>{jobs.length}</strong> applications.</p>

      <div className="stats">
        {statuses.map((status) => (
          <span key={status} className={`badge ${status}`}>
            {status} : {jobs.filter((job) => job.status === status).length}
          </span>
        ))}
      </div>

      <AddJobForm onAdd={addJob} />

      <label>
        <input type="checkbox" checked={hideRejected} onChange={(e) => setHideRejected(e.target.checked)} 
        />
        Hide Rejected
        
        <select value={sortedOrder} onChange={(e) => setSortedOrder(e.target.value)}>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
      </label>
      



      {
        sortedJobs.map((job) => (
          <JobCard
            key={job.id}
            job = {job}
            onDelete = {deleteJob}
            onStatusChange = {updateStatus}
          />
        ))}
      
    </div>
  );
}

export default App;