const API_URL = import.meta.env.VITE_API_URL;
const TOKEN_KEY = "hiretrail-token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export async function request(path, options = {}){
    const headers = {...options.headers};

    if (typeof options.body === "string"){
        headers["Content-Type"] = "application/json";
    }

    const token = getToken();
    if(token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}${path}`, {...options, headers, signal: AbortSignal.timeout(90000),});

    if (res.status === 401) { 
        clearToken();
        window.dispatchEvent(new Event("auth: logout"));
    }

    if(!res.ok){
        let message = `Request failed (${res.status})`;
        try{
            const data = await res.json();
            if(typeof data.detail === "string"){
                message = data.detail;
            }

            else if (Array.isArray(data.detail)) {
                message = data.detail.map((d) => d.msg).join(", ");
            }

        }

        catch{

        }

        throw new Error(message);
        
    }

    if (res.status === 204){
        return null;
    }

    return res.json();
}