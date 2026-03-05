import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        if (storedToken) {
            try {
                const decoded = jwtDecode(storedToken);
                const currentTime = Date.now() / 1000;
                
                if (decoded.exp < currentTime) {
                    // Si el token expiró, cerramos sesión automáticamente
                    logout();
                } else {
                    setToken(storedToken);
                    setUser({ 
                        id: decoded.sub, 
                        nombre: decoded.nombre, 
                        email: decoded.email, 
                        rol: decoded.rol 
                    });
                }
            } catch (error) {
                console.error("Error al decodificar el token", error);
                logout();
            }
        }
    }, []);

    const login = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
        
        const decoded = jwtDecode(newToken);
        setUser({ 
            id: decoded.sub, 
            nombre: decoded.nombre, 
            email: decoded.email, 
            rol: decoded.rol 
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};