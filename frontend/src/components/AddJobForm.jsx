import { useState } from "react";


const emptyForm = {
    company: "",
    role: "",
    location: "",
    dateApplied: "",
    status: "applied",
    jobLink: "",
};

function AddJobForm({onAdd}){
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState(emptyForm);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.company || !formData.role){
            alert("Company and role are required!");
            return;
        }

        setSubmitting(true);
        try{
            await onAdd(formData);
            setFormData(emptyForm);
        }

        catch (err) {
            alert(`Could not add the job: ${err.message}`);
        }

        finally{
            setSubmitting(false);
        }
    };


    return(
        <form className="add-form" onSubmit={handleSubmit}>
            <h3>➕ Add Application</h3>

            <input name="company" placeholder="Company" value={formData.company} onChange={handleChange}/>
            <input name="role" placeholder="Role" value={formData.role} onChange={handleChange} />
            <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
            <input name="dateApplied" type="date" value={formData.dateApplied} onChange={handleChange} />
            <input name="jobLink" type="url" placeholder="Add Job Link" value={formData.jobLink} onChange={handleChange} />

            <select name="status" value={formData.status} onChange={handleChange}>
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
            </select>


            <button type="submit" disabled={submitting}> {submitting ? "Adding..." : "Add Job"} </button>

        </form>  
    );
}

export default AddJobForm;