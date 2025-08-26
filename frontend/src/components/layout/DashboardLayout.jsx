import React from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import {  Calendar, DollarSign, Stethoscope, FileText, Package, 
  BarChart3, Settings, Clock, Users, UserCheck, Video, Pill, LogOut ,MapPin, Clipboard, Plus 
} from "lucide-react";

// Import des dashboards et sections (vérifier que ces fichiers existent aux chemins spécifiés)
import ClinicDashboard from '../clinic/ClinicDashboard';
import ServicesManagement from '../clinic/ServicesManagement';
import DoctorsManagement from '../clinic/DoctorsManagement';
import ReportsHistory from '../clinic/ReportsHistory';
import AppointmentRequests from '../clinic/AppointmentRequests';


import PharmacistDashboard from '../pharmacist/PharmacistDashboard';
import InventoryAlerts from '../pharmacist/InventoryAlerts';
import PricingManagement from '../pharmacist/PricingManagement';
import ReservationManagement from '../pharmacist/ReservationManagement';

import DoctorDashboard from '../doctor/DoctorDashboard';
import NurseDashboard from '../nurse/NurseDashboard';
import SecretaryDashboard from '../secretary/SecretaryDashboard';

// Composant DashboardLayout : gère la structure générale de l'interface utilisateur
// après l'authentification (barre latérale, en-tête, zone de contenu principale)
const DashboardLayout = ({ role, onLogout }) => {
  const location = useLocation(); // Hook pour obtenir l'emplacement actuel (URL)

  // Définition des éléments de navigation pour chaque rôle
  
const navItems = {
  clinic: [
    { path: 'dashboard', name: 'Tableau de Bord', icon: <BarChart3 /> },
    { path: 'appointments', name: 'Demandes RDV', icon: <Calendar /> },
    { path: 'services', name: 'Services médicaux', icon: <Package /> },
    { path: 'doctors', name: 'Médecins', icon: <Users /> },
    { path: 'pricing', name: 'Tarification', icon: <DollarSign /> },
    { path: 'reports', name: 'Historique & Rapports', icon: <FileText /> },
    { path: 'settings', name: 'Configuration', icon: <Settings /> },
  ],
  pharmacist: [
    { path: 'dashboard', name: 'Tableau de Bord', icon: <BarChart3 /> },
    { path: 'prescriptions', name: 'Demandes ordonnances', icon: <FileText /> },
    { path: 'inventory', name: 'Stock & Inventaire', icon: <Package /> },
    { path: 'pricing', name: 'Prix & Disponibilité', icon: <DollarSign /> },
    { path: 'reservations', name: 'Réservations', icon: <Clock /> },
    { path: 'settings', name: 'Configuration', icon: <Settings /> },
  ],
  doctor: [
    { path: 'dashboard', name: 'Tableau de Bord', icon: <BarChart3 /> },
    { path: 'profile', name: 'Profil médecin', icon: <UserCheck /> },
    { path: 'schedule', name: 'Planning', icon: <Calendar /> },
    { path: 'teleconsult', name: 'Téléconsultations', icon: <Video /> },
    { path: 'patients', name: 'Dossiers patients', icon: <FileText /> },
    { path: 'prescriptions', name: 'Ordonnances', icon: <Pill /> },
  ],
  nurse: [
    { path: 'dashboard', name: 'Tableau de Bord', icon: <BarChart3 /> },
    { path: 'profile', name: 'Profil infirmier', icon: <UserCheck /> },
    { path: 'zones', name: 'Zones intervention', icon: <MapPin /> },
    { path: 'skills', name: 'Compétences', icon: <Stethoscope /> },
    { path: 'missions', name: 'Missions', icon: <Route /> },
    { path: 'reports', name: 'Rapports soins', icon: <Clipboard /> },
  ],
  secretary: [
    { path: 'dashboard', name: 'Tableau de Bord', icon: <BarChart3 /> },
    { path: 'appointments', name: 'Demandes RDV', icon: <Calendar /> },
    { path: 'new-appointment', name: 'Nouveau RDV', icon: <Plus /> },
    { path: 'doctors', name: 'Médecins disponibles', icon: <Users /> },
    { path: 'schedule', name: 'Planning du jour', icon: <Clock /> },
  ],
};

// Obtenir les éléments de navigation spécifiques au rôle actuel
const currentNavItems = navItems[role] || [];

  return (
    <div className="dashboard-layout">
      {/* En-tête de l'application */}
      <header className="app-header">
        <div className="app-header-logo">
          <Stethoscope className="text-white h-6 w-6 mr-2" />
          <span className="text-xl font-bold">HealthPro</span>
        </div>
        <div className="app-header-user">
          <span className="mr-4" style={{marginRight: '1rem'}}>Bienvenue, {role}</span>
          <button onClick={onLogout} className="logout-button">
            <LogOut className="h-4 w-4 mr-2" /> Se déconnecter
          </button>
        </div>
      </header>

      {/* Conteneur principal : barre latérale + contenu */}
      <div className="main-content-wrapper">
        {/* Barre latérale de navigation */}
        <aside className="sidebar">
          <nav>
            <ul>
              {currentNavItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={`/${role}/${item.path}`} // Construit le chemin (ex: /clinic/dashboard)
                    className={`sidebar-link ${location.pathname.includes(item.path) ? 'active' : ''}`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Zone de contenu principale où les composants des dashboards seront rendus */}
        <main className="dashboard-main-content">
         <Routes>
  {/* Redirection par défaut */}
  <Route path="/" element={<Navigate to={`/${role}/dashboard`} replace />} />
  <Route path={`/${role}`} element={<Navigate to={`/${role}/dashboard`} replace />} />

  {/* Rôle clinic */}
  {role === 'clinic' && (
    <>
      <Route path="/clinic/dashboard" element={<ClinicDashboard />} />
      <Route path="/clinic/appointments" element={<AppointmentRequests />} />
      <Route path="/clinic/services" element={<ServicesManagement />} />
      <Route path="/clinic/doctors" element={<DoctorsManagement />} />
      <Route path="/clinic/pricing" element={<PricingManagement />} />
      <Route path="/clinic/reports" element={<ReportsHistory />} />
      <Route path="/clinic/settings" element={<div>Configuration Clinic</div>} />
    </>
  )}

  {/* Rôle pharmacist */}
  {role === 'pharmacist' && (
    <>
      <Route path="/pharmacist/dashboard" element={<PharmacistDashboard />} />
      <Route path="/pharmacist/prescriptions" element={<div>Demandes ordonnances</div>} />
      <Route path="/pharmacist/inventory" element={<InventoryAlerts />} />
      <Route path="/pharmacist/pricing" element={<PricingManagement />} />
      <Route path="/pharmacist/reservations" element={<ReservationManagement />} />
      <Route path="/pharmacist/settings" element={<div>Configuration Pharmacist</div>} />
    </>
  )}

  {/* Rôle doctor */}
  {role === 'doctor' && (
    <>
      <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
      <Route path="/doctor/profile" element={<div>Profil médecin</div>} />
      <Route path="/doctor/schedule" element={<div>Planning</div>} />
      <Route path="/doctor/teleconsult" element={<div>Téléconsultations</div>} />
      <Route path="/doctor/patients" element={<div>Dossiers patients</div>} />
      <Route path="/doctor/prescriptions" element={<div>Ordonnances</div>} />
    </>
  )}

  {/* Rôle nurse */}
  {role === 'nurse' && (
    <>
      <Route path="/nurse/dashboard" element={<NurseDashboard />} />
      <Route path="/nurse/profile" element={<div>Profil infirmier</div>} />
      <Route path="/nurse/zones" element={<div>Zones intervention</div>} />
      <Route path="/nurse/skills" element={<div>Compétences</div>} />
      <Route path="/nurse/missions" element={<div>Missions</div>} />
      <Route path="/nurse/reports" element={<div>Rapports soins</div>} />
    </>
  )}

  {/* Rôle secretary */}
  {role === 'secretary' && (
    <>
      <Route path="/secretary/dashboard" element={<SecretaryDashboard />} />
      <Route path="/secretary/appointments" element={<AppointmentRequests />} />
      <Route path="/secretary/new-appointment" element={<div>Nouveau RDV</div>} />
      <Route path="/secretary/doctors" element={<div>Médecins disponibles</div>} />
      <Route path="/secretary/schedule" element={<div>Planning du jour</div>} />
    </>
  )}

  {/* Route fallback */}
  <Route path="*" element={<div>Page non trouvée pour le rôle {role}</div>} />
</Routes>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
