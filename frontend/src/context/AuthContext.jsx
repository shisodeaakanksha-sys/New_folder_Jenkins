import { createContext, useContext, useState } from "react";
import { authService } from "../services/authService";
import { tokenService } from "../services/tokenService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const login = async (credentials) => {

        const response = await authService.login(credentials);

        tokenService.setToken(response.token);

        setUser(response);

        return response;

    };

    const logout = () => {

        tokenService.removeToken();

        setUser(null);

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth = () => useContext(AuthContext);
