import React, { useState } from 'react'; // Importe React et le hook useState pour gérer l'état local
import { Calendar, Download, Filter, BarChart3, TrendingUp, Users, DollarSign, Clock } from 'lucide-react'; // Importe les icônes nécessaires de Lucide React

import '../styles/ReportsHistory.css'; // Importe le fichier CSS dédié pour le style
// La structure des données de rapport est implicite dans les objets JavaScript.
// Pas besoin d'interface TypeScript en JS.

// Données de rapport factices pour simuler un historique de données.
const mockReportData = [
  {
    period: '2024-01', // Période du rapport (ex: "Année-Mois")
    appointments: {
      total: 245,
      confirmed: 220,
      cancelled: 15,
      noShow: 10
    },
    revenue: {
      total: 15240,
      byService: {
        'Consultation générale': 8500,
        'Consultation cardiologie': 4800,
        'Consultation dermatologie': 1940
      },
      byDoctor: {
        'Dr. Martin': 8500,
        'Dr. Leroy': 4800,
        'Dr. Bernard': 1940
      }
    },
    doctors: {
      totalActive: 8,
      consultations: {
        'Dr. Martin': 85,
        'Dr. Leroy': 60,
        'Dr. Bernard': 45,
        'Dr. Petit': 30,
        'Dr. Dubois': 25
      }
    },
    services: {
      mostRequested: ['Consultation générale', 'Consultation cardiologie', 'Consultation dermatologie'],
      performance: {
        'Consultation générale': { count: 170, revenue: 8500 },
        'Consultation cardiologie': { count: 60, revenue: 4800 },
        'Consultation dermatologie': { count: 30, revenue: 1940 }
      }
    }
  },
  {
    period: '2023-12',
    appointments: {
      total: 198,
      confirmed: 180,
      cancelled: 12,
      noShow: 6
    },
    revenue: {
      total: 12680,
      byService: {
        'Consultation générale': 7200,
        'Consultation cardiologie': 3840,
        'Consultation dermatologie': 1640
      },
      byDoctor: {
        'Dr. Martin': 7200,
        'Dr. Leroy': 3840,
        'Dr. Bernard': 1640
      }
    },
    doctors: {
      totalActive: 7,
      consultations: {
        'Dr. Martin': 72,
        'Dr. Leroy': 48,
        'Dr. Bernard': 32,
        'Dr. Petit': 26,
        'Dr. Dubois': 20
      }
    },
    services: {
      mostRequested: ['Consultation générale', 'Consultation cardiologie', 'Consultation dermatologie'],
      performance: {
        'Consultation générale': { count: 144, revenue: 7200 },
        'Consultation cardiologie': { count: 48, revenue: 3840 },
        'Consultation dermatologie': { count: 26, revenue: 1640 }
      }
    }
  }
];

// Composant fonctionnel ReportsHistory
const ReportsHistory = () => {
  // `selectedPeriod` : État pour la période de rapport actuellement sélectionnée (ex: '2024-01')
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  // `reportType` : État pour le type de rapport (mensuel, trimestriel, annuel)
  const [reportType, setReportType] = useState('monthly'); // Valeur par défaut 'monthly'
  
  // `currentReport` : Le rapport pour la période sélectionnée. Utilise le premier si aucune correspondance.
  const currentReport = mockReportData.find(report => report.period === selectedPeriod) || mockReportData[0];
  // `previousReport` : Le rapport pour la période précédente (fixé à '2023-12' pour la démo).
  const previousReport = mockReportData.find(report => report.period === '2023-12') || mockReportData[1];

  // Fonction utilitaire pour calculer la croissance en pourcentage.
  const calculateGrowth = (current, previous) => {
    if (previous === 0) return current > 0 ? 'Infinity' : '0.0'; // Gère la division par zéro
    return ((current - previous) / previous * 100).toFixed(1);
  };

  // Fonction pour gérer l'exportation du rapport.
  const exportReport = () => {
    console.log('Exporting report for period:', selectedPeriod);
    // Logique d'exportation réelle irait ici (ex: générer un PDF, CSV).
    alert(`Rapport pour la période ${selectedPeriod} exporté ! (Voir la console pour les détails)`);
  };

  // Rendu du composant ReportsHistory
  return (
    // Conteneur principal des rapports
    <div className="reports-history-container">
      {/* En-tête de la page des rapports */}
      <div className="report-header">
        <div>
          <h1 className="report-title">Historique & Rapports</h1>
          <p className="report-description">Analyse des performances par période</p>
        </div>
        {/* Bouton d'exportation */}
        <div className="report-actions">
          <button
            onClick={exportReport}
            className="export-button"
          >
            <Download className="icon-small" /> {/* Icône de téléchargement */}
            <span>Exporter</span>
          </button>
        </div>
      </div>

      {/* Section des filtres de rapport */}
      <div className="filter-card">
        <div className="filter-controls">
          <div>
            <label htmlFor="report-type-select" className="filter-label">
              Type de rapport
            </label>
            <select
              id="report-type-select"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="filter-select"
            >
              <option value="monthly">Mensuel</option>
              <option value="quarterly">Trimestriel</option>
              <option value="yearly">Annuel</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="period-select" className="filter-label">
              Période
            </label>
            <select
              id="period-select"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="filter-select"
            >
              <option value="2024-01">Janvier 2024</option>
              <option value="2023-12">Décembre 2023</option>
              <option value="2023-11">Novembre 2023</option>
              <option value="2023-10">Octobre 2023</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section des statistiques principales */}
      <div className="stats-grid-reports">
        {/* Carte : Total RDV */}
        <div className="stat-card-report">
          <div className="stat-content">
            <div>
              <p className="stat-label">Total RDV</p>
              <p className="stat-value">{currentReport.appointments.total}</p>
              <div className="stat-trend">
                <TrendingUp className="trend-icon-up" />
                <span className="stat-trend-value-up">
                  +{calculateGrowth(currentReport.appointments.total, previousReport.appointments.total)}%
                </span>
              </div>
            </div>
            <div className="stat-icon-wrapper stat-icon-blue">
              <Calendar className="stat-icon" />
            </div>
          </div>
        </div>

        {/* Carte : Revenus */}
        <div className="stat-card-report">
          <div className="stat-content">
            <div>
              <p className="stat-label">Revenus</p>
              <p className="stat-value">€{currentReport.revenue.total.toLocaleString()}</p>
              <div className="stat-trend">
                <TrendingUp className="trend-icon-up" />
                <span className="stat-trend-value-up">
                  +{calculateGrowth(currentReport.revenue.total, previousReport.revenue.total)}%
                </span>
              </div>
            </div>
            <div className="stat-icon-wrapper stat-icon-green">
              <DollarSign className="stat-icon" />
            </div>
          </div>
        </div>

        {/* Carte : Taux de confirmation */}
        <div className="stat-card-report">
          <div className="stat-content">
            <div>
              <p className="stat-label">Taux confirmation</p>
              <p className="stat-value">
                {((currentReport.appointments.confirmed / currentReport.appointments.total) * 100).toFixed(1)}%
              </p>
              <div className="stat-trend">
                <TrendingUp className="trend-icon-up" />
                <span className="stat-trend-value-up">
                  +{(((currentReport.appointments.confirmed / currentReport.appointments.total) - 
                    (previousReport.appointments.confirmed / previousReport.appointments.total)) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="stat-icon-wrapper stat-icon-purple">
              <BarChart3 className="stat-icon" />
            </div>
          </div>
        </div>

        {/* Carte : Médecins actifs */}
        <div className="stat-card-report">
          <div className="stat-content">
            <div>
              <p className="stat-label">Médecins actifs</p>
              <p className="stat-value">{currentReport.doctors.totalActive}</p>
              <div className="stat-trend">
                <TrendingUp className="trend-icon-up" />
                <span className="stat-trend-value-up">
                  +{currentReport.doctors.totalActive - previousReport.doctors.totalActive}
                </span>
              </div>
            </div>
            <div className="stat-icon-wrapper stat-icon-orange">
              <Users className="stat-icon" />
            </div>
          </div>
        </div>
      </div>

      {/* Section des détails par service et par médecin */}
      <div className="reports-grid-details">
        {/* Performance par service */}
        <div className="performance-card">
          <div className="performance-header">
            <h2 className="performance-title">Performance par service</h2>
          </div>
          <div className="performance-list-wrapper">
            <div className="performance-list">
              {Object.entries(currentReport.services.performance).map(([service, data]) => (
                <div key={service} className="performance-item">
                  <div className="performance-item-details">
                    <h3 className="performance-item-name">{service}</h3>
                    <p className="performance-item-count">{data.count} consultations</p>
                  </div>
                  <div className="performance-item-summary">
                    <p className="performance-item-revenue">€{data.revenue.toLocaleString()}</p>
                    <p className="performance-item-avg">
                      €{(data.revenue / data.count).toFixed(0)} / consultation
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance par médecin */}
        <div className="performance-card">
          <div className="performance-header">
            <h2 className="performance-title">Performance par médecin</h2>
          </div>
          <div className="performance-list-wrapper">
            <div className="performance-list">
              {Object.entries(currentReport.doctors.consultations)
                .sort(([,a], [,b]) => b - a) // Trie par nombre de consultations (décroissant)
                .slice(0, 5) // Affiche les 5 meilleurs médecins
                .map(([doctor, consultations]) => {
                  const revenue = currentReport.revenue.byDoctor[doctor] || 0; // Récupère le revenu spécifique au docteur
                  return (
                    <div key={doctor} className="performance-item">
                      <div className="performance-item-details">
                        <h3 className="performance-item-name">{doctor}</h3>
                        <p className="performance-item-count">{consultations} consultations</p>
                      </div>
                      <div className="performance-item-summary">
                        <p className="performance-item-revenue">€{revenue.toLocaleString()}</p>
                        <p className="performance-item-avg">
                          €{consultations > 0 ? (revenue / consultations).toFixed(0) : 0} / consultation
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>

      {/* Section d'analyse des rendez-vous */}
      <div className="appointments-analysis-card">
        <div className="performance-header">
          <h2 className="performance-title">Analyse des rendez-vous</h2>
        </div>
        <div className="appointments-analysis-grid">
          {/* Item : Confirmés */}
          <div className="appointment-analysis-item">
            <div className="analysis-circle analysis-circle-green">
              <span className="analysis-value">
                {currentReport.appointments.confirmed}
              </span>
            </div>
            <h3 className="analysis-title">Confirmés</h3>
            <p className="analysis-percentage">
              {((currentReport.appointments.confirmed / currentReport.appointments.total) * 100).toFixed(1)}%
            </p>
          </div>
          
          {/* Item : Annulés */}
          <div className="appointment-analysis-item">
            <div className="analysis-circle analysis-circle-yellow">
              <span className="analysis-value">
                {currentReport.appointments.cancelled}
              </span>
            </div>
            <h3 className="analysis-title">Annulés</h3>
            <p className="analysis-percentage">
              {((currentReport.appointments.cancelled / currentReport.appointments.total) * 100).toFixed(1)}%
            </p>
          </div>
          
          {/* Item : No-show */}
          <div className="appointment-analysis-item">
            <div className="analysis-circle analysis-circle-red">
              <span className="analysis-value">
                {currentReport.appointments.noShow}
              </span>
            </div>
            <h3 className="analysis-title">No-show</h3>
            <p className="analysis-percentage">
              {((currentReport.appointments.noShow / currentReport.appointments.total) * 100).toFixed(1)}%
            </p>
          </div>
          
          {/* Item : Total */}
          <div className="appointment-analysis-item">
            <div className="analysis-circle analysis-circle-blue">
              <span className="analysis-value">
                {currentReport.appointments.total}
              </span>
            </div>
            <h3 className="analysis-title">Total</h3>
            <p className="analysis-period-change">
              +{calculateGrowth(currentReport.appointments.total, previousReport.appointments.total)}% vs période précédente
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsHistory; // Exporte le composant pour utilisation.
