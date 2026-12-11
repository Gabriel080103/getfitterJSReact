import { useState } from "react";
import { AuthContext } from "./UseAuth";
import { login as loginRequest } from "../services/loginAPIFacade.js";

export function AuthProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return Boolean(localStorage.getItem("jwtToken"));
    });

    async function loginUser(credentials) {
        const data = await loginRequest(credentials);
        setIsLoggedIn(true);
        return data;
    }

    function logout() {
        localStorage.removeItem("jwtToken");
        setIsLoggedIn(false);
    }

    return (
        <AuthContext.Provider value={{ isLoggedIn, loginUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
}