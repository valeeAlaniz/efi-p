import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card'; 
import { useNavigate } from 'react-router-dom';
import { Tag } from 'primereact/tag'; // Importamos Tag para las categorías
import Comments from './Comments'; 

export default function Home() {
    const { user, token, logout } = useContext(AuthContext);
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    const fetchPosts = async () => {
        try {
            const response = await fetch('http://localhost:5001/posts');
            if (response.ok) {
                const data = await response.json();
                setPosts(data);
            }
        } catch (error) { 
            console.error("Error al cargar posts:", error); 
        }
    };

    useEffect(() => { 
        fetchPosts(); 
    }, []);

    const handleBorrar = async (id) => {
        if (!window.confirm("¿Segura que quieres eliminar esta publicación?")) return;
        try {
            const response = await fetch(`http://localhost:5001/posts/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                fetchPosts(); 
            }
        } catch (error) { 
            console.error("Error al borrar:", error); 
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh' }}>
            
            {/* Cabecera Minimalista y Moderna */}
            <header style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '40px 0', marginBottom: '20px'
            }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '3rem', fontWeight: '800', color: 'var(--text-main)' }}>
                        Explora el <span style={{ color: 'var(--primary-color)' }}>Blog</span>
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Proyectos y pensamientos de la comunidad EFI.</p>
                </div>
                
                {user && (
                    <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div className="hidden md:block">
                            <div style={{ fontWeight: 'bold' }}>{user.nombre}</div>
                            <small style={{ color: 'var(--primary-color)', fontWeight: '600', textTransform: 'uppercase' }}>{user.rol}</small>
                        </div>
                        <Button icon="pi pi-power-off" severity="danger" rounded text onClick={handleLogout} tooltip="Cerrar Sesión" />
                    </div>
                )}
            </header>

            {/* Barra de Acciones */}
            <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>Publicaciones recientes</h3>
                {user && (
                    <Button 
                        label="NUEVA PUBLICACIÓN" 
                        icon="pi pi-plus" 
                        className="p-button-raised p-button-primary" 
                        style={{ borderRadius: '12px' }}
                        onClick={() => navigate('/create-post')} 
                    />
                )}
            </div>

            {/* Cuadrícula (Grid) de Posts */}
            <main style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
                gap: '25px' 
            }}>
                {posts.length === 0 ? (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '50px' }}>
                        <i className="pi pi-search" style={{ fontSize: '3rem', color: '#ccc', marginBottom: '15px' }}></i>
                        <h3>No hay publicaciones todavía.</h3>
                    </div>
                ) : (
                    posts.map((post) => {
                        const esDueño = user && parseInt(user.id) === post.autor_id;
                        const esAdmin = user && user.rol === 'admin';
                        const tienePermiso = esDueño || esAdmin;

                        return (
                            <Card 
                                key={post.id} 
                                style={{ height: '100%', borderLeft: '6px solid var(--primary-color)' }}
                                className="flex flex-column"
                            >
                                {/* Categoría y Fecha */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                    <Tag 
                                        value={post.categoria_nombre || "General"} 
                                        style={{ background: 'var(--primary-light)', color: 'var(--primary-color)', borderRadius: '8px' }}
                                    />
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                        <i className="pi pi-calendar mr-1"></i> {post.fecha}
                                    </span>
                                </div>

                                <h2 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '15px', color: 'var(--text-main)' }}>{post.titulo}</h2>
                                
                                <p style={{ 
                                    fontSize: '1.05rem', 
                                    color: '#4b5563', 
                                    lineHeight: '1.6', 
                                    marginBottom: '20px',
                                    flexGrow: 1 
                                }}>
                                    {post.contenido}
                                </p>
                                
                                {/* Sección de Comentarios (dentro de la card) */}
                                <Comments postId={post.id} />

                                {/* Footer de la Card */}
                                <div style={{ 
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                                    borderTop: '1px solid #f1f5f9', paddingTop: '20px', marginTop: '20px' 
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ 
                                            width: '35px', height: '35px', borderRadius: '50%', 
                                            background: 'var(--primary-color)', color: 'white',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 'bold', fontSize: '0.9rem'
                                        }}>
                                            {post.autor.charAt(0).toUpperCase()}
                                        </div>
                                        <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{post.autor}</span>
                                    </div>
                                    
                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        {tienePermiso && (
                                            <>
                                                <Button 
                                                    icon="pi pi-pencil" 
                                                    className="p-button-rounded p-button-warning p-button-text" 
                                                    onClick={() => navigate(`/edit-post/${post.id}`)} 
                                                />
                                                <Button 
                                                    icon="pi pi-trash" 
                                                    className="p-button-rounded p-button-danger p-button-text" 
                                                    onClick={() => handleBorrar(post.id)} 
                                                />
                                            </>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        );
                    })
                )}
            </main>
        </div>
    );
}