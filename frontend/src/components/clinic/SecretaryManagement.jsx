import React from 'react';
import { UserPlus, List } from 'lucide-react'; 
import '../styles/SecretaryManagement.css';

// Composant SecretaryManagement
const SecretaryManagement = () => {
  // Données de démo
  const secretaries = [
    { id: 1, name: 'Sophie Laurent', email: 'sophie.l@clinic.com', status: 'Active' },
    { id: 2, name: 'Marc Dubois', email: 'marc.d@clinic.com', status: 'Active' },
  ];

  return (
    <div className="secretary-card">
      <h2 className="secretary-title">Gestion des Secrétaires</h2>
      <ul className="secretary-list">
        {secretaries.map((secretary) => (
          <li key={secretary.id} className="secretary-item">
            <div className="secretary-info">
              <UserPlus className="secretary-icon" />
              <div>
                <p className="secretary-name">{secretary.name}</p>
                <p className="secretary-email">{secretary.email}</p>
              </div>
            </div>
            <span className={`status ${secretary.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
              {secretary.status}
            </span>
          </li>
        ))}
      </ul>
      <div className="secretary-actions">
        <button className="btn gray">
          <List className="btn-icon" />
          <span>Voir tout</span>
        </button>
        <button className="btn blue">
          <UserPlus className="btn-icon" />
          <span>Ajouter</span>
        </button>
      </div>
    </div>
  );
};

export default SecretaryManagement;
