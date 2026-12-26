import { request } from "./client";

export const getJobs = () => request("/jobs");

export const createJob = (job) => request("/jobs", {method: "POST", body: JSON.stringify(job)});

export const updateJob = (id, updates) => request(`/jobs/${id}`, {method: "PATCH", body: JSON.stringify(updates)});

export const deleteJob = (id) => request(`/jobs/${id}`, {method: "DELETE"});

export const analyzeJob = (id) => request(`/jobs/${id}/analyze`, {method: "POST"});