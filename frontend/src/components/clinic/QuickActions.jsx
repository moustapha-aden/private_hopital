import React from 'react'; 
import { Plus, UserPlus, Calendar } from 'lucide-react'; 
import '../styles/QuickActions.css'; // Fichier CSS dédié

// Composant QuickActions
const QuickActions = () => {
  return (
    <div className="quick-actions">
      {/* Nouveau RDV */}
      <button className="quick-btn">
        <Plus className="quick-icon blue" />
        <span className="quick-label">Nouveau RDV</span>
      </button>

      {/* Ajouter Patient */}
      <button className="quick-btn">
        <UserPlus className="quick-icon green" />
        <span className="quick-label">Ajouter Patient</span>
      </button>

      {/* Voir Calendrier */}
      <button className="quick-btn">
        <Calendar className="quick-icon purple" />
        <span className="quick-label">Voir Calendrier</span>
      </button>
    </div>
  );
};

export default QuickActions;
