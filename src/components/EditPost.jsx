import { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Card } from 'primereact/card';
import { AuthContext } from '../context/AuthContext';

const EditPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);
    const toast = useRef(null);
    const [categorias, setCategorias] = useState([]);

    useEffect(() => {
        // Cargamos categorías
        fetch('http://localhost:5001/categorias')
            .then(res => res.json())
            .then(data => setCategorias(data));

        // Cargamos el post actual para rellenar el formulario
        fetch('http://localhost:5001/posts') // Aquí buscamos en la lista por simplicidad
            .then(res => res.json())
            .then(data => {
                const postAEditar = data.find(p => p.id === parseInt(id));
                if (postAEditar) {
                    formik.setValues({
                        titulo: postAEditar.titulo,
                        contenido: postAEditar.contenido,
                        categoria_id: postAEditar.categoria_id
                    });
                }
            });
    }, [id]);

    const formik = useFormik({
        initialValues: { titulo: '', contenido: '', categoria_id: null },
        validationSchema: Yup.object({
            titulo: Yup.string().required('El título es obligatorio'),
            contenido: Yup.string().required('El contenido no puede estar vacío'),
            categoria_id: Yup.number().required('Elegí una categoría')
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
                    toast.current.show({ severity: 'success', summary: 'Actualizado', detail: '¡Post editado!', life: 3000 });
                    setTimeout(() => navigate('/'), 1500);
                }
            } catch (error) {
                toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo editar', life: 3000 });
            }
        }
    });

    return (
        <div style={{ maxWidth: '800px', margin: '20px auto' }}>
            <Toast ref={toast} />
            <Card title="Editar Publicación">
                <form onSubmit={formik.handleSubmit} className="p-fluid">
                    <div className="field mb-4">
                        <label htmlFor="titulo">Título</label>
                        <InputText id="titulo" name="titulo" value={formik.values.titulo} onChange={formik.handleChange} />
                    </div>
                    <div className="field mb-4">
                        <label htmlFor="categoria_id">Categoría</label>
                        <Dropdown id="categoria_id" name="categoria_id" value={formik.values.categoria_id} options={categorias} optionLabel="nombre" optionValue="id" onChange={formik.handleChange} placeholder="Selecciona categoría" />
                    </div>
                    <div className="field mb-4">
                        <label htmlFor="contenido">Contenido</label>
                        <InputTextarea id="contenido" name="contenido" value={formik.values.contenido} onChange={formik.handleChange} rows={5} />
                    </div>
                    <div className="flex gap-2">
                        <Button type="submit" label="Guardar Cambios" icon="pi pi-check" />
                        <Button type="button" label="Cancelar" className="p-button-secondary" onClick={() => navigate('/')} />
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default EditPost;