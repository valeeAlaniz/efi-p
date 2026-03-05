import { useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Card } from 'primereact/card';
import { AuthContext } from '../context/AuthContext';

const LoginForm = () => {
    // Traemos la función login de nuestro contexto (la que usa jwt-decode)
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const toast = useRef(null);

    const formik = useFormik({
        initialValues: {
            email: '',
            password: ''
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Email inválido').required('El email es obligatorio'),
            password: Yup.string().required('La contraseña es obligatoria')
        }),
        onSubmit: async (values) => {
            try {
                const response = await fetch('http://localhost:5001/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(values)
                });

                const data = await response.json();

                if (response.ok) {
                    // ¡Acá ocurre la magia! Le pasamos SOLO el token al contexto
                    login(data.token);
                    
                    toast.current.show({ severity: 'success', summary: '¡Éxito!', detail: 'Inicio de sesión correcto', life: 3000 });
                    
                    // Esperamos 1.5 segundos para que se vea el cartelito verde y lo mandamos al Home
                    setTimeout(() => {
                        navigate('/');
                    }, 1500);
                } else {
                    toast.current.show({ severity: 'error', summary: 'Error', detail: data.message || 'Credenciales inválidas', life: 3000 });
                }
            } catch (error) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo conectar con el servidor', life: 3000 });
            }
        }
    });

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <Toast ref={toast} />
            <Card title="Iniciar Sesión" style={{ width: '400px' }}>
                <form onSubmit={formik.handleSubmit} className="p-fluid">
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

                    <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                        <Button type="submit" label="Ingresar" className="p-button-primary" style={{ flex: 1 }} />
                        <Button type="button" label="Crear Cuenta" className="p-button-secondary p-button-outlined" style={{ flex: 1 }} onClick={() => navigate('/register')} />
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default LoginForm;