import axios from 'axios';
import React, { useEffect, useState } from 'react';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Accès refusé. Veuillez vous connecter.');
      return;
    }
    fetch(`${import.meta.env.VITE_API_URL}/users`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setUsers(data);
        else setError(data.message || 'Erreur d’accès');
      })
      .catch(() => setError('Erreur serveur'));
  }, []);

  return (
    <div>
      <h2>Liste des utilisateurs (admin)</h2>
      {error && <div style={{color:'red'}}>{error}</div>}
      <ul>
        {users.map((u: any) => (
          <li key={u.id}>{u.username} ({u.roles.map((r: any) => r.name).join(', ')})</li>
        ))}
      </ul>
    </div>
  );
}


  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Liste des utilisateurs</h2>
      {error && <p className="text-red-600 mb-4 text-center">{error}</p>}
      <ul className="divide-y divide-gray-200">
        {users.map(user => (
          <li key={user.id} className="py-2 px-2 hover:bg-gray-100 rounded transition flex items-center">
            <span className="text-gray-700">{user.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
