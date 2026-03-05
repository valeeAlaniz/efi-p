import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const Comments = ({ postId }) => {
    const { user, token } = useContext(AuthContext);
    const [comentarios, setComentarios] = useState([]);
    const [nuevoComentario, setNuevoComentario] = useState('');
    
    // Estados para la edición
    const [editandoId, setEditandoId] = useState(null);
    const [textoEditado, setTextoEditado] = useState('');

    const fetchComentarios = async () => {
        const res = await fetch(`http://localhost:5001/posts/${postId}/comentarios`);
        const data = await res.json();
        setComentarios(data);
    };

    useEffect(() => { fetchComentarios(); }, [postId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!nuevoComentario.trim()) return;
        const res = await fetch(`http://localhost:5001/posts/${postId}/comentarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ texto: nuevoComentario })
        });
        if (res.ok) { setNuevoComentario(''); fetchComentarios(); }
    };

    const borrarComentario = async (id) => {
        if (!window.confirm("¿Borrar comentario?")) return;
        const res = await fetch(`http://localhost:5001/comentarios/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchComentarios();
    };

    const guardarEdicion = async (id) => {
        const res = await fetch(`http://localhost:5001/comentarios/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ texto: textoEditado })
        });
        if (res.ok) {
            setEditandoId(null);
            fetchComentarios();
        }
    };

    return (
        <div style={{ marginTop: '20px', padding: '15px', background: '#f1f5f9', borderRadius: '10px' }}>
            <h4 style={{ marginBottom: '15px', color: '#334155' }}>Comentarios ({comentarios.length})</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {comentarios.map(c => {
                    const esAutor = user && user.id === String(c.autor_id);
                    const esAdmin = user && user.rol === 'admin';
                    const puedeGestionar = esAutor || esAdmin;

                    return (
                        <div key={c.id} style={{ background: 'white', padding: '12px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                                <small style={{ color: '#64748b' }}><b>{c.autor}</b> • {c.fecha}</small>
                                
                                {puedeGestionar && (
                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        <Button icon="pi pi-pencil" className="p-button-rounded p-button-warning p-button-text p-button-sm" 
                                            onClick={() => { setEditandoId(c.id); setTextoEditado(c.texto); }} />
                                        <Button icon="pi pi-trash" className="p-button-rounded p-button-danger p-button-text p-button-sm" 
                                            onClick={() => borrarComentario(c.id)} />
                                    </div>
                                )}
                            </div>

                            {editandoId === c.id ? (
                                <div style={{ display: 'flex', gap: '5px', marginTop: '5px' }}>
                                    <InputText value={textoEditado} onChange={(e) => setTextoEditado(e.target.value)} style={{ flex: 1 }} />
                                    <Button icon="pi pi-check" className="p-button-success p-button-sm" onClick={() => guardarEdicion(c.id)} />
                                    <Button icon="pi pi-times" className="p-button-secondary p-button-sm" onClick={() => setEditandoId(null)} />
                                </div>
                            ) : (
                                <p style={{ margin: 0, color: '#1e293b' }}>{c.texto}</p>
                            )}
                        </div>
                    );
                })}
            </div>

            {user && (
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                    <InputText value={nuevoComentario} onChange={(e) => setNuevoComentario(e.target.value)} placeholder="Escribe un comentario..." style={{ flex: 1 }} />
                    <Button icon="pi pi-send" type="submit" className="p-button-primary" />
                </form>
            )}
        </div>
    );
};

export default Comments;