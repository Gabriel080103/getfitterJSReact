import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

export function UseAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth skal bruges inde i AuthProvider");
    }

    return context;
}