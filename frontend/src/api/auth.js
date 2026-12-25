import { request } from "./client";

export const register = (email, password) => request("/auth/register", {method: "POST", body: JSON.stringify({email, password}),});

export const login = (email, password) => request("/auth/login", {method: "POST", body: new URLSearchParams({username: email, password}),});

export const getMe = () => request("/auth/me");