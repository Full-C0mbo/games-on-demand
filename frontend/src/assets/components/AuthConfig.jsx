import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function Authtentication ({children}) {
    const [token, setToken] = useState(sessionStorage.getItem("token"));

    function login(receivedToken) {
        sessionStorage.setItem("token", receivedToken);
        setToken(receivedToken);
    }

    function logout() {
        sessionStorage.removeItem("token");
        setToken(null);
    }

    return (
        <AuthContext.Provider value={{ token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function getAuth() { return useContext(AuthContext); }