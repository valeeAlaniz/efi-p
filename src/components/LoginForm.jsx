import React, { useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';

const LoginForm = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const toast = useRef(null);

    const formik = useFormik({
        initialValues: { email: '', password: '' },
        validationSchema: Yup.object({
            email: Yup.string().email('Email inválido').required('El email es obligatorio'),
            password: Yup.string().required('La contraseña es obligatoria')
        }),
        onSubmit: async (values) => {
            try {
                const response = await fetch('http://localhost:5001/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values)
                });
                const data = await response.json();

                if (response.ok) {
                    login(data.token);
                    navigate('/');
                } else {
                    toast.current.show({ severity: 'error', summary: 'Error', detail: data.mensaje });
                }
            } catch (error) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo conectar con el servidor' });
            }
        }
    });

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <Toast ref={toast} />
            <Card style={{ width: '100%', maxWidth: '400px', borderRadius: '20px' }} className="shadow-4">
                <div className="text-center mb-5">
                    <div className="inline-flex align-items-center justify-content-center bg-primary-light border-circle mb-3" style={{ width: '60px', height: '60px' }}>
                        <i className="pi pi-lock" style={{ fontSize: '2rem', color: 'var(--primary-color)' }}></i>
                    </div>
                    <h2 className="text-3xl font-bold">¡Hola de <span style={{ color: 'var(--primary-color)' }}>nuevo!</span></h2>
                    <p className="text-muted">Ingresa a tu cuenta de EFI Miniblog</p>
                </div>

                <form onSubmit={formik.handleSubmit} className="p-fluid">
                    <div className="field mb-4">
                        <label className="font-semibold mb-2 block">Email</label>
                        <InputText name="email" value={formik.values.email} onChange={formik.handleChange} placeholder="tu@email.com" />
                        {formik.errors.email && <small className="p-error">{formik.errors.email}</small>}
                    </div>
                    <div className="field mb-5">
                        <label className="font-semibold mb-2 block">Contraseña</label>
                        <Password name="password" value={formik.values.password} onChange={formik.handleChange} toggleMask feedback={false} placeholder="********" />
                    </div>
                    <Button type="submit" label="INGRESAR" className="p-button-primary py-3 font-bold" style={{ borderRadius: '12px' }} />
                </form>

                <p className="text-center mt-4 text-sm text-600">
                    ¿No tienes cuenta? <Link to="/register" style={{ color: 'var(--primary-color)', fontWeight: '700', textDecoration: 'none' }}>Regístrate aquí</Link>
                </p>
            </Card>
        </div>
    );
};

export default LoginForm;