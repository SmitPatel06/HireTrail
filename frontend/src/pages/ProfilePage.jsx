import { useEffect, useState } from "react";
import * as profileApi from "../api/profile";

function ProfilePage(){
    const [resume, setResume] = useState("");
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState(null);

    useEffect(() => {
        let ignore = false;

        profileApi
            .getResume()

            .then((data) => {
                if(!ignore) setResume(data.resumeText || "");
            })

            .catch((err) => {
                if(!ignore) setStatus(err.message);
            })

            .finally(() => {
                if(!ignore) setLoading(false);
            })

        return () => {
            ignore = true;
        };

    }, []);

    const handleSave = async () => {
        setStatus("saving");

        try{
            await profileApi.saveResume(resume);
            setStatus("saved");
        }

        catch (err) {
            setStatus(err.message);
        }
    };

    if(loading){
        return(
            <div className="loading">
                <div className="spinner" />
            </div>
        );
    }

    return (
        <div className="details">
            <h2>Your Resume 📄</h2>
            <p className="auth-subtitle">Paste your resume as plain text. It's used to score how well you match each job.</p>

            <textarea className="resume-input" rows={18} value={resume} onChange={(e) => {setResume(e.target.value); setStatus(null);}} placeholder="Copy everything from your resume PDF and paste it here." />

            <div className="profile-actions">
                <button className="btn-primary" onClick={handleSave} disabled={status === "saving"}>
                    {status === "saving" ? "Saving..." : "Save Resume"}
                </button>

                {status === "saved" && <span className="saved-note">Saved ✅</span>}
                {status && status !== "saving" && status !== "saved" &&(<span className="error-note">{status}</span>)}
            </div>
        </div>
    );
}

export default ProfilePage;