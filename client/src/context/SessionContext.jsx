import { createContext, useContext, useState, useEffect } from "react";

const SessionContext = createContext();

export const useSession = () => useContext(SessionContext);

export const SessionProvider = ({ children }) => {
    const[isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(sessionStorage.getItem("user"));
        console.log("the useEffect runs : ", storedUser);
        if(storedUser) {
            setUser(storedUser);
            setIsLoggedIn(true);
        }
    }, []);
    const login = (userData) => {
        setIsLoggedIn(true);
        setUser(userData);
        sessionStorage.setItem("user", JSON.stringify(userData));
    };
    const logout = (Data) => {
        if (Data) {
            setIsLoggedIn(false);
            setUser(null);
            sessionStorage.removeItem("user");
        }
    };
    return (
        <SessionContext.Provider value={{ isLoggedIn, user, login, logout }}>
            {children}
        </SessionContext.Provider>
    );
    };