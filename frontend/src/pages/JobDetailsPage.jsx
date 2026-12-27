import { useParams, useNavigate, Link, useAsyncError } from "react-router";
import { useState,useEffect } from "react";
import { STATUSES } from "../constants";
import MatchResult from "../components/MatchResult";

function JobDetailsPage({jobs, onDelete, onUpdate, onAnalyze}){
    const {id} = useParams();
    const navigate = useNavigate();

    const job = jobs.find((j) => String(j.id) === id);

    const [notes, setNotes] = useState(job?.notes || "");

    useEffect(() => {
        setNotes(job?.notes || "");
    }, [job?.id]);

    const [description, setDescription] = useState(job?.jobDescription || "");
    const [analyzing, setAnalyzing] = useState(false);
    const [analyzeError, setAnalyzeError] = useState(null);

    useEffect(() => {
        setDescription(job?.jobDescription || "");
        setAnalyzeError(null);
    }, [job?.id]);

    if(!job){
        return(
            <div className="empty-page">
                <h2>Job Not Found....</h2>
                <Link to="/board">⬅️ Back to board</Link>
            </div>
        );
    }

    const handleDelete = () => {
        onDelete(job.id);
        navigate("/board");
    };

    const handleAnalyze = async () => {
        setAnalyzeError(null);
        setAnalyzing(true);

        try{
            if(description !== (job.jobDescription || "")){
                await onUpdate(job.id, {jobDescription: description});
            }

            await onAnalyze(job.id);
        }

        catch (err) {
            console.error(err);
            setAnalyzeError(err.message);
        }

        finally{
            setAnalyzing(false);
        }
    };

    return(
        <div className="details">
            <Link to="/board" className="back">⬅️ Back to board</Link>

            <div className="details-header">
                <div>
                    <h2>{job.company}</h2>
                    <p className="role">{job.role}</p>
                </div>

                <span className={`badge ${job.status}`}>{job.status}</span>
            </div>

            <div className="details-info">
                {job.location && <p>📍 {job.location}</p>}
                {job.dateApplied && <p>📅 {job.dateApplied}</p>}
                {job.lastUpdated && <p>🔄️ {job.lastUpdated}</p>}
                {job.jobLink && (
                    <a href={job.jobLink} target="_blank" rel="noopener noreferrer">View Posting ↗️</a>
                )}
            </div>

            <label className="field">
                Status

                <select value={job.status} onChange={(e) => onUpdate(job.id, {status: e.target.value})}>
                    {STATUSES.map((s) => (
                        <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                </select>
            </label>

            <label className="field">
                    Notes

                    <textarea rows={6} placeholder="Recruiter Name, Interview Questions, Salary Range..." value={notes} 
                        onChange={(e) => setNotes(e.target.value)}
                        onBlur={() => {
                            if(notes !== (job.notes || "")){
                                onUpdate(job.id, { notes });
                            }
                        }}
                        />
            </label>

            <div className="ai-section">
                <h3>🤖 AI match analysis</h3>

                <label className="field">Job Description
                    <textarea rows={8} placeholder="Paste the full job posting here..." 
                              value={description} onChange={(e) => setDescription(e.target.value)} onBlur={() => {
                                if(description !== (job.jobDescription || "")){
                                    onUpdate(job.id, {jobDescription: description});
                                }}}/>
                </label>

                <button className="btn-primary" onClick={handleAnalyze} disabled={analyzing || !description.trim()}>
                    {analyzing ? "Analyzing... (this can take a few seconds)" : job.matchAnalysis ? "Re-analyze ✨" : "Analyze match ✨"}
                </button>

                {analyzeError && <div className="auth-error ai-error">{analyzeError}</div>}

                {job.matchAnalysis && !analyzing && (<MatchResult score={job.matchScore} analysis={job.matchAnalysis} />)}
            </div>

            <button className="danger" onClick={handleDelete}>Delete Application</button>
        </div>
    );
}

export default JobDetailsPage;