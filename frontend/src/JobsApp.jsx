import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import * as api from "./api/jobs";
import DashboardPage from "./pages/DashboardPage";
import BoardPage from "./pages/BoardPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useSlow } from "./hooks/useSlow";
import ProfilePage from "./pages/ProfilePage";
import { motion } from "motion/react";
import BoardSkeleton from "./components/BoardSkeleton";


function JobsApp(){
    const [jobs, setjobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const slow = useSlow(loading);
    const location = useLocation();

    useEffect(() => {
        let ignore = false;

        api
            .getJobs()

            .then((data) => {
                if (!ignore){
                    setjobs(data);
                }
            })

            .catch((err) => {
                if(!ignore){
                    setError(`Couldn't load jobs: ${err.message}`);
                }
            })

            .finally(() =>{
                if(!ignore){
                    setLoading(false);
                }
            });
            
            return () => {
                ignore = true;
            };
    }, []);

    const addJob = async (formData) => {
        const newJob = await api.createJob(formData);
        setjobs((prev) => [newJob, ...prev]);
    };

    const updateJob = async (id, updates) => {
        const previous = jobs;

        setjobs((prev) => prev.map((job) => (job.id === id ? {...job, ...updateJob} : job)));

        try{
            const saved = await api.updateJob(id, updates);
            setjobs((prev) => prev.map((job) => (job.id === id ? saved : job)));
        }

        catch (err) {
            setjobs(previous);
            setError(`Couldn't update: ${err.message}`);
        }
    };

    const analyzeJob = async (id) => {
        const updated = await api.analyzeJob(id);
        setjobs((prev) => prev.map((job) => (job.id === id ? updated : job)));
    };

    const deleteJob = async (id) => {
        const previous = jobs;

        setjobs((prev) => prev.filter((job) => job.id !== id));

        try{
            await api.deleteJob(id);
        }

        catch (err) {
            setjobs(previous);
            setError(`Couldn't delete: ${err.message}`);
        }
    };

    if(loading){
        return (
            <>
                <BoardSkeleton />
                {slow && (
                    <p className="slow-note">☕ Waking up the server… this can take up to a minute on the free tier</p>
                )}
            </>
        );
    }

    return(
        <>
            {error && (
                <div className="error-banner">
                    <span>⚠️ {error}</span>
                    <button onClick={() => setError(null)}>X</button>
                </div>
            )}

            <motion.div key={location.pathname} initial={{opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} transition={{duration: 0.3, ease: [0.22, 1, 0.36, 1]}}>
                <Routes location={location}>
                    <Route index element={<DashboardPage jobs={jobs} />} />
                    <Route path="board" element={<BoardPage jobs={jobs} onAdd={addJob} onDelete={deleteJob} onUpdate={updateJob} />} />
                    <Route path="*" element={<NotFoundPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="jobs/:id" element={<JobDetailsPage jobs={jobs} onDelete={deleteJob} onUpdate={updateJob} onAnalyze={analyzeJob} />}></Route>
                </Routes>
            </motion.div>

        </>
    );
}

export default JobsApp;