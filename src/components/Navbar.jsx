import { useContext } from 'react';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const items = [
        { label: 'Inicio', icon: 'pi pi-home', command: () => navigate('/') }
    ];

    const end = (
        <div className="flex align-items-center gap-3">
            {user ? (
                <>
                    <div className="flex flex-column text-right mr-3">
                        <span className="font-bold text-sm" style={{ color: 'var(--text-main)' }}>{user.nombre}</span>
                        <span className="text-xs font-medium uppercase" style={{ color: 'var(--primary-color)' }}>{user.rol}</span>
                    </div>
                    <Button icon="pi pi-sign-out" severity="danger" rounded text onClick={() => { logout(); navigate('/login'); }} />
                </>
            ) : (
                <div className="flex gap-2">
                    <Button label="Ingresar" icon="pi pi-sign-in" text onClick={() => navigate('/login')} />
                    <Button label="Crear Cuenta" className="p-button-primary" onClick={() => navigate('/register')} />
                </div>
            )}
        </div>
    );

    return <Menubar model={items} end={end} className="shadow-sm" />;
};

export default Navbar;