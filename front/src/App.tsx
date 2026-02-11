import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Users from './pages/Users';

const App: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-gray-50">
    <nav className="bg-white shadow mb-8">
      <div className="container mx-auto px-4 py-4 flex gap-4 justify-center">
        <Link to="/login" className="text-blue-600 hover:underline font-semibold">Connexion</Link>
        <span className="text-gray-400">|</span>
        <Link to="/register" className="text-blue-600 hover:underline font-semibold">Inscription</Link>
        <span className="text-gray-400">|</span>
        <Link to="/users" className="text-blue-600 hover:underline font-semibold">Utilisateurs</Link>
      </div>
    </nav>
    <main className="flex-1 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/users" element={<Users />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
    </main>
  </div>
);

export default App;
