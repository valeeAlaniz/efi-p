import React, { useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';

const RegisterForm = () => {
    const navigate = useNavigate();
    const toast = useRef(null);

    const roles = [
        { label: 'Usuario', value: 'user' },
        { label: 'Administrador', value: 'admin' }
    ];

    const formik = useFormik({
        initialValues: { nombre: '', email: '', password: '', rol: 'user' },
        validationSchema: Yup.object({
            nombre: Yup.string().required('El nombre es obligatorio'),
            email: Yup.string().email('Email inválido').required('El email es obligatorio'),
            password: Yup.string().min(6, 'Mínimo 6 caracteres').required('La contraseña es obligatoria')
        }),
        onSubmit: async (values) => {
            const response = await fetch('http://localhost:5001/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values)
            });

            if (response.ok) {
                toast.current.show({ severity: 'success', summary: '¡Éxito!', detail: 'Cuenta creada' });
                setTimeout(() => navigate('/login'), 1500);
            }
        }
    });

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '85vh', padding: '20px' }}>
            <Toast ref={toast} />
            <Card style={{ width: '100%', maxWidth: '450px', borderRadius: '20px' }} className="shadow-4">
                <h2 className="text-center text-3xl font-bold mb-2">Crear <span style={{ color: 'var(--primary-color)' }}>Cuenta</span></h2>
                <p className="text-center text-muted mb-5 text-sm">Únete a la comunidad de diseño y código</p>

                <form onSubmit={formik.handleSubmit} className="p-fluid">
                    <div className="field mb-3">
                        <label className="font-semibold mb-2 block text-sm">Nombre Completo</label>
                        <InputText name="nombre" value={formik.values.nombre} onChange={formik.handleChange} />
                    </div>
                    <div className="field mb-3">
                        <label className="font-semibold mb-2 block text-sm">Email</label>
                        <InputText name="email" value={formik.values.email} onChange={formik.handleChange} />
                    </div>
                    <div className="field mb-3">
                        <label className="font-semibold mb-2 block text-sm">Contraseña</label>
                        <Password name="password" value={formik.values.password} onChange={formik.handleChange} toggleMask />
                    </div>
                    <div className="field mb-5">
                        <label className="font-semibold mb-2 block text-sm">¿Cuál es tu rol?</label>
                        <Dropdown name="rol" value={formik.values.rol} options={roles} onChange={formik.handleChange} />
                    </div>
                    <Button type="submit" label="REGISTRARME" className="p-button-primary py-3 font-bold" />
                </form>
            </Card>
        </div>
    );
};

export default RegisterForm;