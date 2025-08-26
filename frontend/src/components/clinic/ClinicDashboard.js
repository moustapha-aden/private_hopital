import React from 'react'; // Importe la bibliothèque React
import { Calendar, Users, DollarSign, TrendingUp, Clock, AlertCircle, Plus } from 'lucide-react'; // Importe les icônes nécessaires de Lucide React
import StatsCard from '../shared/StatsCard'; // Importe le composant de carte de statistiques partagé
import AppointmentRequests from './AppointmentRequests'; // Importe le composant de requêtes de rendez-vous
import QuickActions from './QuickActions'; // Importe le composant d'actions rapides
import SecretaryManagement from './SecretaryManagement'; // Importe le composant de gestion de secrétaire

import '../../styles.css';


// Définition du composant fonctionnel ClinicDashboard
// Il utilise le type React.FC pour une meilleure typage avec TypeScript, si utilisé.
const ClinicDashboard = () => {
  // Définition des données statistiques affichées sur le tableau de bord
  const stats = [
    {
      title: 'Demandes en attente', // Titre de la carte de statistique
      value: '18', // Valeur principale de la statistique
      change: '-5', // Changement par rapport à la période précédente
      trend: 'down', // Indique une tendance à la hausse
      icon: Calendar, // Icône associée à la statistique (ici, un calendrier)
      color: 'blue' // Couleur thématique de la carte
    },
    {
      title: 'RDV confirmés aujourd\'hui',
      value: '32',
      change: '+8%',
      trend: 'up',
      icon: Users, // Icône d'utilisateurs
      color: 'green'
    },
    {
      title: 'Revenus cette semaine',
      value: '€4,580',
      change: '+15%',
      trend: 'up',
      icon: DollarSign, // Icône de dollar
      color: 'purple'
    },
    {
      title: 'Services actifs',
      value: '12',
      change: '+2',
      trend: 'up',
      icon: TrendingUp, // Icône de tendance à la hausse
      color: 'orange'
    }
  ];

  // Rendu du composant ClinicDashboard
  return (
    // Conteneur principal avec un espacement vertical et un padding responsive
    <div className="clinic-dashboard-container">
      {/* En-tête du tableau de bord avec titre, description et actions rapides */}
      <div className="dashboard-header">
        <div>
          {/* Titre principal du tableau de bord */}
          <h1 className="dashboard-title">Administration Clinique</h1>
          {/* Description sous le titre */}
          <p className="dashboard-description">Gestion des rendez-vous, services et médecins</p>
        </div>
        {/* Section des actions rapides et de l'état de mise à jour */}
        <div className="dashboard-actions">
          {/* Indicateur de dernière mise à jour */}
          <div className="update-status">
            <Clock className="icon-small" />
            <span>Mise à jour: il y a 2 min</span>
          </div>
          {/* Bouton pour ajouter un nouveau service */}
          <button className="new-service-button">
            <Plus className="icon-small" />
            <span>Nouveau service</span>
          </button>
        </div>
      </div>

      {/* Section des cartes de statistiques */}
      <div className="stats-grid">
        {/* Mappe sur le tableau 'stats' pour rendre chaque carte de statistique */}
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} /> // Chaque élément 'stat' est passé comme props à StatsCard
        ))}
      </div>

      {/* Section principale avec les composants de gestion des requêtes, actions rapides et de secrétaire */}
      <div className="main-content-grid">
        <AppointmentRequests /> {/* Composant pour afficher les requêtes de rendez-vous */}
        <QuickActions /> {/* RENDU DU COMPOSANT QUICKACTIONS ICI */}
        <SecretaryManagement /> {/* Composant pour la gestion de la secrétaire */}
      </div>
    </div>
  );
};

export default ClinicDashboard; // Exporte le composant pour qu'il puisse être utilisé ailleurs dans l'application
