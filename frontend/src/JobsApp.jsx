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
import confetti from "canvas-confetti";
import { useToast } from "./context/ToastContext";

function celebrate() {
    confetti({
        particleCount: 140,
        spread: 90,
        origin: {y: 0.6},
        disableForReducedMotion: true,
    });
}

function JobsApp(){
    const [jobs, setjobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const slow = useSlow(loading);
    const location = useLocation();
    const toast = useToast();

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
        toast(`Added ${newJob.company} ✅`);
    };

    const updateJob = async (id, updates) => {
        const previous = jobs;
        const oldJob = jobs.find((job) => job.id === id);

        setjobs((prev) => prev.map((job) => (job.id === id ? {...job, ...updateJob} : job)));

        if(updates.status === "offer" && oldJob?.status !== "offer"){
            celebrate();
            toast(`🎉 Offer from ${oldJob.company}! Congrats!`, {duration: 6000});
        }

        try{
            const saved = await api.updateJob(id, updates);
            setjobs((prev) => prev.map((job) => (job.id === id ? saved : job)));
        }

        catch (err) {
            setjobs(previous);
            toast(`Couldn't update: ${err.message}`, {type: "error"});
        }
    };

    const analyzeJob = async (id) => {
        const updated = await api.analyzeJob(id);
        setjobs((prev) => prev.map((job) => (job.id === id ? updated : job)));
        toast(`Match analysis ready: ${updated.matchScore}% 🎯`);
    };

    const deleteJob = (id) => {
        const job = jobs.find((j) => j.id === id);
        if(!job) return;

        setjobs((prev) => prev.filter((j) => j.id !== id));

        let undone = false;
        toast(`Deleted ${job.company}`,{
            type: "info",
            duration: 5000,
            action: {
                label: "Undo",
                onClick: () => {
                    undone = true; 
                    setjobs((prev) => [job, ...prev]);
                },
            },
        });

        setTimeout(async () => {
            if(undone) return;
            
            try{
                await api.deleteJob(id);
            }

            catch (err) {
                setjobs((prev) => [job, ...prev]);
                toast(`Couldn't delete: ${err.message}`, {type: "error"});
            }

        }, 5000);
        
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