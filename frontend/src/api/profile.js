import { request } from "./client";

export const getResume = () => request("/auth/me/resume");

export const saveResume = (resumeText) => request("/auth/me/resume", {method: "PUT", body: JSON.stringify({resumeText})});