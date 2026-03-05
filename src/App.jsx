import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import { ToastContainer } from 'react-toastify';

import Navbar from './components/Navbar';
import Home from './components/Home';
import LoginForm from './components/LoginForm';
import CreatePost from './components/CreatePost';
import RegisterForm from './components/RegisterForm';
import EditPost from './components/EditPost'; // <--- CHEQUEÁ QUE ESTO ESTÉ

function App() {
  return (
    <>
        <Navbar />
        <div className="container" style={{ padding: '0 20px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/create-post" element={<CreatePost />} />
              
              {/* LA RUTA MÁGICA: */}
              <Route path="/edit-post/:id" element={<EditPost />} /> 
            </Routes>
        </div>
        <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;