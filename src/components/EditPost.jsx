import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Card } from 'primereact/card';
import { ProgressSpinner } from 'primereact/progressspinner';
import { AuthContext } from '../context/AuthContext';

const EditPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);
    const toast = useRef(null);
    
    const [categorias, setCategorias] = useState([]);
    const [cargando, setCargando] = useState(true);

    const formik = useFormik({
        initialValues: { titulo: '', contenido: '', categoria_id: '' },
        validationSchema: Yup.object({
            titulo: Yup.string().required('El título es obligatorio'),
            contenido: Yup.string().required('El contenido no puede estar vacío'),
            categoria_id: Yup.number().required('Selecciona una categoría')
        }),
        onSubmit: async (values) => {
            try {
                const response = await fetch(`http://localhost:5001/posts/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(values)
                });

                if (response.ok) {
                    toast.current.show({ severity: 'success', summary: '¡Actualizado!', detail: 'Los cambios se guardaron con éxito' });
                    setTimeout(() => navigate('/'), 1500);
                } else {
                    toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar la publicación' });
                }
            } catch (error) {
                console.error(error);
            }
        }
    });

    useEffect(() => {
        const cargarData = async () => {
            try {
                // 1. Cargamos categorías
                const resCat = await fetch('http://localhost:5001/categorias');
                const dataCat = await resCat.json();
                setCategorias(dataCat);

                // 2. Cargamos el post específico
                const resPost = await fetch('http://localhost:5001/posts');
                const dataPosts = await resPost.json();
                const encontrado = dataPosts.find(p => p.id === parseInt(id));

                if (encontrado) {
                    formik.setValues({
                        titulo: encontrado.titulo,
                        contenido: encontrado.contenido,
                        categoria_id: encontrado.categoria_id
                    });
                }
                setCargando(false);
            } catch (error) {
                console.error("Error cargando datos:", error);
                setCargando(false);
            }
        };
        cargarData();
    }, [id]);

    if (cargando) {
        return (
            <div className="flex justify-content-center align-items-center" style={{ height: '80vh' }}>
                <ProgressSpinner />
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '20px' }}>
            <Toast ref={toast} />
            <Card style={{ width: '100%', maxWidth: '650px', borderRadius: '20px', borderTop: '8px solid var(--primary-color)' }} className="shadow-4">
                <div className="text-center mb-5">
                    <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--text-main)' }}>
                        Editar <span style={{ color: 'var(--primary-color)' }}>Publicación</span>
                    </h2>
                    <p className="text-muted">Ajusta los detalles de tu entrada</p>
                </div>

                <form onSubmit={formik.handleSubmit} className="p-fluid">
                    <div className="field mb-4">
                        <label htmlFor="titulo" style={{ fontWeight: '700', marginBottom: '8px', display: 'block', color: 'var(--text-main)' }}>Título</label>
                        <InputText 
                            id="titulo" name="titulo" 
                            value={formik.values.titulo} 
                            onChange={formik.handleChange} 
                            className={formik.errors.titulo ? 'p-invalid' : ''}
                        />
                        {formik.errors.titulo && <small className="p-error">{formik.errors.titulo}</small>}
                    </div>

                    <div className="field mb-4">
                        <label htmlFor="categoria_id" style={{ fontWeight: '700', marginBottom: '8px', display: 'block', color: 'var(--text-main)' }}>Categoría</label>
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
                        <label htmlFor="contenido" style={{ fontWeight: '700', marginBottom: '8px', display: 'block', color: 'var(--text-main)' }}>Contenido</label>
                        <InputTextarea 
                            id="contenido" name="contenido" 
                            value={formik.values.contenido} 
                            onChange={formik.handleChange} 
                            rows={8} 
                            autoResize
                        />
                    </div>

                    <div className="flex gap-3 mt-4">
                        <Button 
                            type="submit" 
                            label="GUARDAR CAMBIOS" 
                            icon="pi pi-save" 
                            className="p-button-primary flex-grow-1 py-3" 
                            style={{ borderRadius: '12px', fontSize: '1.1rem' }} 
                        />
                        <Button 
                            type="button" 
                            label="CANCELAR" 
                            icon="pi pi-times" 
                            className="p-button-text p-button-secondary" 
                            onClick={() => navigate('/')} 
                        />
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default EditPost;