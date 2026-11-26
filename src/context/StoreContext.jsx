'use client';

import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const url = (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_BACKEND_URL) || "";
    const [token, setToken] = useState("");
    const [role, setRole] = useState("");
    const [showLogin, setShowLogin] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setToken(localStorage.getItem("token") || "");
            setRole(localStorage.getItem("role") || "");
        }

        // Axios Interceptor to gracefully handle expired tokens
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response && (error.response.status === 401 || error.response.status === 403)) {
                    if (error.response.data?.message?.includes("Token") || error.response.data?.message?.includes("Authorized")) {
                        if (typeof window !== 'undefined') {
                            localStorage.removeItem("token");
                            localStorage.removeItem("role");
                        }
                        setToken("");
                        setRole("");
                    }
                }
                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.response.eject(interceptor);
        };
    }, []);

    const logout = () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem("token");
            localStorage.removeItem("role");
        }
        setToken("");
        setRole("");
    };

    const login = async (email, password) => {
        try {
            const res = await axios.post(`${url}/api/user/login`, { email, password });
            if (res.data.success) {
                if (typeof window !== 'undefined') {
                    localStorage.setItem("token", res.data.token);
                    localStorage.setItem("role", res.data.role);
                }
                setToken(res.data.token);
                setRole(res.data.role);
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error("Login Error", error);
        }
    };

    const contextValue = {
        showLogin,
        setShowLogin,
        url,
        token,
        setToken,
        role,
        setRole,
        login,
        logout,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;