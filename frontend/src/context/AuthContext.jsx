import { createContext, useContext, useEffect, useState } from "react";
import * as authAPI from "../api/auth";
import { getToken, setToken, clearToken } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({children}){
    const [user, setUser] = useState(null);

    const [checking, setChecking] = useState(() => Boolean(getToken()));

    useEffect(() => {
        if(!getToken()) return;

        let ignore = false;

        authAPI
            .getMe()
            .then((me) => {
                if(!ignore) setUser(me)
            })
            
            .catch(() => clearToken())
            .finally(() => {if(!ignore) setChecking(false)} );

            return () => {
                ignore = true;
            };
    }, []);
    
    useEffect(() => {
        const handleLogout = () => setUser(null);

        window.addEventListener("auth:logout", handleLogout);
        return () => window.removeEventListener("auth:logout", handleLogout);
    }, []);

    const login = async (email, password) => {
        const { access_token } = await authAPI.login(email, password);
        setToken(access_token);
        setUser(await authAPI.getMe());
    };

    const register = async (email, password) => {
        const {access_token} = await authAPI.register(email, password);
        setToken(access_token);
        setUser(await authAPI.getMe());
    };

    const logout = () => {
        clearToken();
        setUser(null);
    };

    return(
        <AuthContext.Provider value={{user, checking, login, register, logout}}>
            {children}
        </AuthContext.Provider>
    );
} 

export function useAuth() {
    return useContext(AuthContext);
}