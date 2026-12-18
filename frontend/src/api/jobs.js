const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options = {}){
    const res = await fetch(`${API_URL}${path}`, {headers: {"Content-Type": "application/json"}, ...options,});

    if(!res.ok){
        let message = `Request failed ($(res.status))`;
        try{
            const data = await res.json();
            if (typeof data.detail === "string"){
                message = data.detail;
            }
            else if (Array.isArray(data.detail)){
                message = data.detail.map((d) => d.msg).join(", ");
            }
        }
        catch{

        }
        throw new Error(message);
    }

    if(res.status === 204) return null;
    return res.json();
}

export const getJobs = () => request("/jobs");

export const createJob = (job) => request("/jobs", {method: "POST", body: JSON.stringify(job)});

export const updateJob = (id, updates) => request(`/jobs/${id}`, {method: "PATCH", body: JSON.stringify(updates)});

export const deleteJob = (id) => request(`/jobs/${id}`, {method: "DELETE"});