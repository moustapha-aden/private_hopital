import React from 'react';
import { User } from 'lucide-react'; // Icônes pour les requêtes
import '../styles/AppointmentRequests.css';

// Composant AppointmentRequests
const AppointmentRequests = () => {
  // Données de démo
  const requests = [
    { id: 1, patient: 'Alice Dubois', time: '10:00', type: 'Consultation', status: 'pending' },
    { id: 2, patient: 'Bob Martin', time: '11:30', type: 'Suivi', status: 'pending' },
    { id: 3, patient: 'Charlie Dupont', time: '14:00', type: 'Urgence', status: 'pending' },
  ];

  return (
    <div className="appointment-card">
      <h2 className="appointment-title">Demandes de Rendez-vous</h2>
      <ul className="appointment-list">
        {requests.map((request) => (
          <li key={request.id} className="appointment-item">
            <div className="appointment-info">
              <User className="appointment-icon" />
              <div>
                <p className="appointment-patient">{request.patient}</p>
                <p className="appointment-detail">{request.type} à {request.time}</p>
              </div>
            </div>
            <div className="appointment-actions">
              <button className="btn accept">Accepter</button>
              <button className="btn decline">Refuser</button>
            </div>
          </li>
        ))}
      </ul>
      <button className="btn see-all">Voir toutes les demandes</button>
    </div>
  );
};

export default AppointmentRequests;
