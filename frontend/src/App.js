import React, { useState } from 'react'; // Importe React et le hook useState pour la gestion de l'état
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom'; // Importe les composants et hooks de React Router pour la navigation
import LoginPage from './components/auth/LoginPage'; // Importe le composant de la page de connexion
import DashboardLayout from './components/layout/DashboardLayout'; // Importe le composant de mise en page du tableau de bord
import './styles.css'; // Importe le fichier CSS global pour les styles

// Le composant principal de l'application.
// Il gère l'état global d'authentification et le rôle de l'utilisateur.
function App() {
  // `useNavigate` est un hook de React Router qui permet de naviguer programmatiquement
  const navigate = useNavigate();

  // `isAuthenticated` : État pour savoir si un utilisateur est connecté ou non.
  // Initialisé en vérifiant si un rôle d'utilisateur est stocké dans le `localStorage`.
  // La fonction passée à `useState` est exécutée une seule fois au premier rendu.
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const storedRole = localStorage.getItem('userRole');
    return !!storedRole; // Retourne `true` si `storedRole` n'est pas nul, `false` sinon.
  });
  
  // `currentRole` : État pour stocker le rôle de l'utilisateur actuellement connecté (ex: 'clinic', 'pharmacist').
  // Initialisé en récupérant le rôle du `localStorage`.
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('userRole'); // Retourne le rôle stocké ou `null` si non trouvé.
  });

  // `handleLogin` : Fonction appelée lors d'une connexion réussie depuis `LoginPage`.
  // Met à jour l'état du rôle et de l'authentification, stocke le rôle dans `localStorage`
  // et redirige l'utilisateur vers son tableau de bord spécifique.
  const handleLogin = (role) => {
    setCurrentRole(role); // Met à jour l'état `currentRole` avec le rôle fourni.
    setIsAuthenticated(true); // Définit l'utilisateur comme authentifié.
    localStorage.setItem('userRole', role); // Stocke le rôle dans le `localStorage` pour persistance.
    
    // Redirection explicite vers le tableau de bord par défaut du rôle (ex: `/clinic/dashboard`).
    // `replace: true` remplace l'entrée actuelle dans l'historique de navigation.
    navigate(`/${role}/dashboard`, { replace: true }); 
  };

  // `handleLogout` : Fonction appelée pour déconnecter l'utilisateur.
  // Réinitialise l'état d'authentification et du rôle, supprime le rôle du `localStorage`
  // et redirige l'utilisateur vers la page de connexion.
  const handleLogout = () => {
    setIsAuthenticated(false); // Définit l'utilisateur comme non authentifié.
    setCurrentRole(null); // Réinitialise le rôle.
    localStorage.removeItem('userRole'); // Supprime le rôle stocké du `localStorage`.
    navigate('/login', { replace: true }); // Redirige vers la page de connexion.
  };

  // Rendu de l'application
  return (
    // Le composant `div` avec la classe "App" englobe tout le contenu.
    // Il est géré par `AppWrapper` qui est enveloppé dans `BrowserRouter` pour le routage.
    <div className="App">
      {/* `Routes` est un conteneur qui rend la première `Route` correspondante. */}
      <Routes>
        {/* Route pour la page de connexion. */}
        {/* Lorsque l'URL est `/login`, le composant `LoginPage` est rendu. */}
        {/* La prop `onLogin` lui est passée pour gérer la connexion. */}
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

        {/* Route générique pour toutes les autres URL (protégées). */}
        {/* Cette route est active si l'utilisateur est authentifié et un rôle est défini. */}
        <Route
          path="/*" // `/*` correspond à toutes les URL qui ne sont pas `/login`.
          element={
            // Condition pour vérifier l'authentification et la présence d'un rôle.
            isAuthenticated && currentRole ? (
              // Si authentifié et rôle présent, affiche le `DashboardLayout`
              // avec le rôle et la fonction de déconnexion.
              <DashboardLayout role={currentRole} onLogout={handleLogout} />
            ) : (
              // Sinon, redirige l'utilisateur vers la page de connexion.
              // C'est un mécanisme de sécurité pour les accès non autorisés.
              <Navigate to="/login" replace />
            )
          }
        />
        {/* Route de secours : si aucune autre route ne correspond et que l'utilisateur n'est pas authentifié, */}
        {/* redirige vers la page de connexion. Cela gère les cas où l'utilisateur tente d'accéder à des chemins invalides. */}
        {!isAuthenticated && <Route path="*" element={<Navigate to="/login" replace />} />}
      </Routes>
    </div>
  );
}

// `AppWrapper` : Un composant simple qui enveloppe le composant `App` dans `BrowserRouter`.
// C'est nécessaire car `useNavigate` (utilisé dans `App`) doit être un descendant de `BrowserRouter`.
// Si ton `index.js` (ou `main.jsx`) enveloppe déjà `<App />` avec `<BrowserRouter>`,
// tu peux exporter `App` directement et supprimer ce `AppWrapper`.
const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper; // Exporte `AppWrapper` pour être rendu comme composant racine de l'application.
