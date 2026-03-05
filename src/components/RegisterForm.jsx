import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Card } from 'primereact/card';

const RegisterForm = () => {
    const navigate = useNavigate();
    const toast = useRef(null);

    const roles = [
        { label: 'Usuario Normal', value: 'usuario' },
        { label: 'Administrador', value: 'admin' }
    ];

    const formik = useFormik({
        initialValues: {
            username: '',
            email: '',
            password: '',
            role: 'usuario' 
        },
        validationSchema: Yup.object({
            username: Yup.string().required('El nombre es obligatorio'),
            email: Yup.string().email('Email inválido').required('El email es obligatorio'),
            password: Yup.string().min(6, 'Mínimo 6 caracteres').required('La contraseña es obligatoria'),
            role: Yup.string().required('Debes seleccionar un rol')
        }),
        onSubmit: async (values) => {
            try {
                const response = await fetch('http://localhost:5001/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(values)
                });

                const data = await response.json();

                if (response.ok) {
                    toast.current.show({ severity: 'success', summary: '¡Éxito!', detail: 'Usuario registrado correctamente', life: 3000 });
                    setTimeout(() => {
                        navigate('/login');
                    }, 1500);
                } else {
                    toast.current.show({ severity: 'error', summary: 'Error', detail: data.message || 'Error al registrar', life: 3000 });
                }
            } catch (error) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo conectar con el servidor', life: 3000 });
            }
        }
    });

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <Toast ref={toast} />
            <Card title="Crear Cuenta" style={{ width: '400px' }}>
                <form onSubmit={formik.handleSubmit} className="p-fluid">
                    <div className="p-field" style={{ marginBottom: '20px' }}>
                        <span className="p-float-label">
                            <InputText 
                                id="username" 
                                name="username" 
                                value={formik.values.username} 
                                onChange={formik.handleChange} 
                                className={formik.errors.username && formik.touched.username ? 'p-invalid' : ''}
                            />
                            <label htmlFor="username">Nombre de Usuario</label>
                        </span>
                        {formik.errors.username && formik.touched.username && <small className="p-error">{formik.errors.username}</small>}
                    </div>

                    <div className="p-field" style={{ marginBottom: '20px' }}>
                        <span className="p-float-label">
                            <InputText 
                                id="email" 
                                name="email" 
                                value={formik.values.email} 
                                onChange={formik.handleChange} 
                                className={formik.errors.email && formik.touched.email ? 'p-invalid' : ''}
                            />
                            <label htmlFor="email">Correo Electrónico</label>
                        </span>
                        {formik.errors.email && formik.touched.email && <small className="p-error">{formik.errors.email}</small>}
                    </div>

                    <div className="p-field" style={{ marginBottom: '20px' }}>
                        <span className="p-float-label">
                            <Password 
                                id="password" 
                                name="password" 
                                value={formik.values.password} 
                                onChange={formik.handleChange} 
                                feedback={false}
                                toggleMask
                                className={formik.errors.password && formik.touched.password ? 'p-invalid' : ''}
                            />
                            <label htmlFor="password">Contraseña</label>
                        </span>
                        {formik.errors.password && formik.touched.password && <small className="p-error">{formik.errors.password}</small>}
                    </div>

                    <div className="p-field" style={{ marginBottom: '20px' }}>
                        <Dropdown 
                            id="role"
                            name="role"
                            value={formik.values.role} 
                            options={roles} 
                            onChange={formik.handleChange} 
                            placeholder="Selecciona un rol" 
                            className={formik.errors.role && formik.touched.role ? 'p-invalid' : ''}
                        />
                        {formik.errors.role && formik.touched.role && <small className="p-error">{formik.errors.role}</small>}
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                        <Button type="submit" label="Registrarse" className="p-button-primary" style={{ flex: 1 }} />
                        <Button type="button" label="Volver al Login" className="p-button-secondary p-button-outlined" style={{ flex: 1 }} onClick={() => navigate('/login')} />
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default RegisterForm;