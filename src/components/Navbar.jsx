import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Items que ve TODO EL MUNDO
    const items = [
        { label: 'Inicio', icon: 'pi pi-home', command: () => navigate('/') }
    ];

    // Si está logueado, sumamos opción de Crear Post
    if (user) {
        items.push({ 
            label: 'Nuevo Post', 
            icon: 'pi pi-plus', 
            command: () => navigate('/create-post') 
        });
    }

    // Parte derecha: Login/Register o Info del Usuario
    const end = (
        <div className="flex align-items-center gap-3">
            {user ? (
                <>
                    <span className="mr-3">
                        Hola, <b>{user.nombre}</b> 
                        <span className="p-badge p-badge-info ml-2">{user.rol}</span>
                    </span>
                    <Button 
                        label="Salir" 
                        icon="pi pi-sign-out" 
                        className="p-button-danger p-button-sm" 
                        onClick={handleLogout} 
                    />
                </>
            ) : (
                <>
                    <Button 
                        label="Ingresar" 
                        icon="pi pi-sign-in" 
                        className="p-button-text" 
                        onClick={() => navigate('/login')} 
                    />
                    <Button 
                        label="Registrarse" 
                        icon="pi pi-user-plus" 
                        onClick={() => navigate('/register')} 
                    />
                </>
            )}
        </div>
    );

    return (
        <div className="card mb-4">
            <Menubar model={items} end={end} style={{ borderRadius: '0', border: 'none', borderBottom: '1px solid #dee2e6' }} />
        </div>
    );
};

export default Navbar;