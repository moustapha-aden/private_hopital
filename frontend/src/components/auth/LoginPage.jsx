import React, { useState } from 'react';
import { Stethoscope, Eye, EyeOff, Lock, Mail, AlertCircle } from 'lucide-react';
import './styles.css'; 

// Composant de page de connexion
const LoginPage = ({ onLogin }) => {
  // États locaux pour gérer les champs et l'affichage
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // toggle affichage mot de passe
  const [selectedRole, setSelectedRole] = useState('clinic'); // rôle par défaut
  const [isLoading, setIsLoading] = useState(false); // état "chargement"
  const [error, setError] = useState(''); // gestion des erreurs

  // Labels affichés dans la liste déroulante
  const roleLabels = {
    clinic: 'Administration Clinique',
    pharmacist: 'Pharmacien',
    doctor: 'Médecin - Téléconsultation',
    nurse: 'Infirmier(ère)',
    secretary: 'Secrétaire Médicale'
  };

  // Comptes de démo pour tester
  const demoCredentials = {
    clinic: { email: 'admin@clinic.com', password: 'admin123' },
    pharmacist: { email: 'pharmacien@pharma.com', password: 'pharma123' },
    doctor: { email: 'docteur@medical.com', password: 'doctor123' },
    nurse: { email: 'infirmier@soins.com', password: 'nurse123' },
    secretary: { email: 'secretaire@clinic.com', password: 'secretary123' }
  };

  // Soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

  if (!email || !password) {
    setError('Veuillez remplir tous les champs.');
    return;
  }

    // Simulation d’un appel serveur avec un délai
    setTimeout(() => {
      const credentials = demoCredentials[selectedRole];
      if (email === credentials.email && password === credentials.password) {
        // Connexion réussie : on renvoie le rôle au parent
        onLogin(selectedRole);
      } else {
        // Sinon erreur
        setError('Email ou mot de passe incorrect');
      }
      setIsLoading(false);
    }, 1000);
  };

  // Remplir automatiquement le formulaire avec un compte de démo
  const handleDemoLogin = (role) => {
    const credentials = demoCredentials[role];
    setEmail(credentials.email);
    setPassword(credentials.password);
    setSelectedRole(role);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        
        {/* --- Header --- */}
        <div className="login-header">
          <div className="login-header-icon">
            <Stethoscope />
          </div>
          <h1>HealthPro</h1>
          <p>Plateforme de santé professionnelle</p>
        </div>

        {/* --- Message d’erreur si login échoué --- */}
        {error && (
          <div className="error-message">
            <AlertCircle />
            <span>{error}</span>
          </div>
        )}

        {/* --- Formulaire --- */}
        <form onSubmit={handleSubmit}>

          {/* Sélection du rôle */}
          <div>
            <label>Type de compte</label>
            <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
              {Object.entries(roleLabels).map(([role, label]) => (
                <option key={role} value={role}>{label}</option>
              ))}
            </select>
          </div>

          {/* Champ Email avec icône */}
          <div className="input-icon">
            <label>Email</label>
            <Mail className="input-icon-left"/>
            <input
              id="email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              required
            />
          </div>

          {/* Champ Mot de passe avec toggle visibilité */}
          <div className="input-icon">
            <label>Mot de passe</label>
            <Lock className="input-icon-left" />
            <input
              id="password-input"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            {/* Bouton pour afficher/masquer le mot de passe */}
            <button 
              type="button" 
              className="input-password-button" 
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="input-icon-right" />
              ) : (
                <Eye className="input-icon-right" />
              )}
            </button>
          </div>

          {/* Bouton de connexion */}
          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        {/* --- Comptes de démo --- */}
        <div className="demo-accounts">
          <p>Comptes de démonstration :</p>
          {Object.entries(roleLabels).map(([role, label]) => (
            <button key={role} onClick={() => handleDemoLogin(role)}>
              <span>{label}</span> ({demoCredentials[role].email})
            </button>
          ))}
        </div>

        {/* --- Footer --- */}
        <div className="login-footer">
          <p>© 2024 HealthPro. Tous droits réservés.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
