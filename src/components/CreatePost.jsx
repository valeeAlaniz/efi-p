import React, { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Card } from 'primereact/card';

const CreatePost = () => {
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();
    const toast = useRef(null);
    const [categorias, setCategorias] = useState([]);

    // Traer categorías para el dropdown
    useEffect(() => {
        fetch('http://localhost:5001/categorias')
            .then(res => res.json())
            .then(data => setCategorias(data));
    }, []);

    const formik = useFormik({
        initialValues: { titulo: '', contenido: '', categoria_id: '' },
        validationSchema: Yup.object({
            titulo: Yup.string().required('El título es obligatorio'),
            contenido: Yup.string().required('Escribe algo de contenido'),
            categoria_id: Yup.number().required('Selecciona una categoría')
        }),
        onSubmit: async (values) => {
            const response = await fetch('http://localhost:5001/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(values)
            });

            if (response.ok) {
                toast.current.show({ severity: 'success', summary: '¡Éxito!', detail: 'Publicación creada correctamente' });
                setTimeout(() => navigate('/'), 1500);
            } else {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo crear el post' });
            }
        }
    });

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '20px' }}>
            <Toast ref={toast} />
            <Card style={{ width: '100%', maxWidth: '600px', borderRadius: '20px', borderTop: '8px solid var(--primary-color)' }}>
                <div className="text-center mb-5">
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)' }}>Nueva <span style={{ color: 'var(--primary-color)' }}>Publicación</span></h2>
                    <p className="text-muted">Comparte tus ideas con la comunidad</p>
                </div>

                <form onSubmit={formik.handleSubmit} className="p-fluid">
                    <div className="field mb-4">
                        <label htmlFor="titulo" style={{ fontWeight: '600', marginBottom: '8px', display: 'block' }}>Título de la entrada</label>
                        <InputText 
                            id="titulo" name="titulo" 
                            value={formik.values.titulo} 
                            onChange={formik.handleChange} 
                            className={formik.errors.titulo ? 'p-invalid' : ''}
                            placeholder="Escribe un título llamativo..."
                        />
                        {formik.errors.titulo && <small className="p-error">{formik.errors.titulo}</small>}
                    </div>

                    <div className="field mb-4">
                        <label htmlFor="categoria_id" style={{ fontWeight: '600', marginBottom: '8px', display: 'block' }}>Categoría</label>
                        <Dropdown 
                            id="categoria_id" name="categoria_id" 
                            value={formik.values.categoria_id} 
                            options={categorias} 
                            optionLabel="nombre" 
                            optionValue="id" 
                            onChange={formik.handleChange} 
                            placeholder="Selecciona una categoría"
                        />
                    </div>

                    <div className="field mb-5">
                        <label htmlFor="contenido" style={{ fontWeight: '600', marginBottom: '8px', display: 'block' }}>Contenido</label>
                        <InputTextarea 
                            id="contenido" name="contenido" 
                            value={formik.values.contenido} 
                            onChange={formik.handleChange} 
                            rows={6} 
                            placeholder="¿De qué trata tu publicación?"
                        />
                    </div>

                    <div className="flex gap-3">
                        <Button type="submit" label="PUBLICAR AHORA" icon="pi pi-check" className="p-button-primary flex-grow-1" style={{ borderRadius: '12px' }} />
                        <Button type="button" label="CANCELAR" icon="pi pi-times" className="p-button-text p-button-secondary" onClick={() => navigate('/')} />
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default CreatePost;