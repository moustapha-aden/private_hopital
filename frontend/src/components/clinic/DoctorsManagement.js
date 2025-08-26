import React, { useState } from 'react'; // Importe React et le hook useState pour gérer l'état local
import { Plus, Edit, Trash2, User, Phone, Mail, Search } from 'lucide-react'; // Importe les icônes nécessaires de Lucide React
import '../styles/DoctorsManagement.css'; // Importe le fichier CSS dédié pour le style

// La structure d'un docteur est implicite dans les objets JavaScript.
// Pas besoin d'interface TypeScript en JS.

// Données initiales pour les docteurs, utilisées pour peupler le tableau au démarrage.
const initialDoctors = [
{
    id: '1',
    name: 'Dr. Martin Dubois',
    email: 'martin.dubois@clinic.com',
    phone: '+33 6 12 34 56 78',
    specialties: ['Médecine générale'],
    services: ['Consultation générale'],
    schedule: {
    monday: { start: '08:00', end: '18:00', available: true },
    tuesday: { start: '08:00', end: '18:00', available: true },
    wednesday: { start: '08:00', end: '12:00', available: true },
    thursday: { start: '08:00', end: '18:00', available: true },
    friday: { start: '08:00', end: '16:00', available: true },
    saturday: { start: '09:00', end: '12:00', available: false },
    sunday: { start: '00:00', end: '00:00', available: false }
    },
    isActive: true,
    joinedAt: '2024-01-01',
    consultationFee: 50
},
{
    id: '2',
    name: 'Dr. Sophie Leroy',
    email: 'sophie.leroy@clinic.com',
    phone: '+33 6 98 76 54 32',
    specialties: ['Cardiologie'],
    services: ['Consultation cardiologie'],
    schedule: {
    monday: { start: '09:00', end: '17:00', available: true },
    tuesday: { start: '09:00', end: '17:00', available: true },
    wednesday: { start: '09:00', end: '17:00', available: true },
    thursday: { start: '09:00', end: '17:00', available: true },
    friday: { start: '09:00', end: '15:00', available: true },
    saturday: { start: '00:00', end: '00:00', available: false },
    sunday: { start: '00:00', end: '00:00', available: false }
    },
    isActive: true,
    joinedAt: '2024-01-01',
    consultationFee: 80
}
];

// Liste des spécialités médicales disponibles pour les docteurs.
const specialties = [
    'Médecine générale',
    'Cardiologie',
    'Dermatologie',
    'Pédiatrie',
    'Gynécologie',
    'Orthopédie',
    'Neurologie',
    'Psychiatrie'
];

// Liste des services médicaux disponibles que les docteurs peuvent proposer.
const services = [
    'Consultation générale',
    'Consultation cardiologie',
    'Consultation dermatologie',
    'Échographie abdominale',
    'ECG',
    'Consultation pédiatrique'
];

// Jours de la semaine, utilisés pour l'affichage et la gestion du planning.
const weekDays = [
    { key: 'monday', label: 'Lundi' },
    { key: 'tuesday', label: 'Mardi' },
    { key: 'wednesday', label: 'Mercredi' },
    { key: 'thursday', label: 'Jeudi' },
    { key: 'friday', label: 'Vendredi' },
    { key: 'saturday', label: 'Samedi' },
    { key: 'sunday', label: 'Dimanche' }
];

// Composant fonctionnel principal pour la gestion des docteurs.
const DoctorsManagement = () => {
  // `doctors` : État qui gère la liste de tous les docteurs.
  const [doctors, setDoctors] = useState(initialDoctors);
  // `searchTerm` : État pour le texte entré dans le champ de recherche.
  const [searchTerm, setSearchTerm] = useState('');
  // `showAddModal` : État booléen pour contrôler la visibilité du modal d'ajout/modification.
  const [showAddModal, setShowAddModal] = useState(false);
  // `editingDoctor` : Stocke le docteur actuellement en cours d'édition (ou null si en mode ajout).
  const [editingDoctor, setEditingDoctor] = useState(null);
  // `formData` : État qui stocke les données du formulaire d'ajout/modification de docteur.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialties: [],
    services: [],
    schedule: { // Structure du planning hebdomadaire par défaut.
      monday: { start: '08:00', end: '18:00', available: true },
      tuesday: { start: '08:00', end: '18:00', available: true },
      wednesday: { start: '08:00', end: '18:00', available: true },
      thursday: { start: '08:00', end: '18:00', available: true },
      friday: { start: '08:00', end: '18:00', available: true },
      saturday: { start: '00:00', end: '00:00', available: false },
      sunday: { start: '00:00', end: '00:00', available: false }
    },
    isActive: true,
    consultationFee: 50
  });

  // `filteredDoctors` : Tableau des docteurs filtrés basés sur `searchTerm`.
  // Cette variable est recalculée à chaque fois que `doctors` ou `searchTerm` change.
  const filteredDoctors = doctors.filter(doctor =>
    // Vérifie si le nom du docteur ou une de ses spécialités correspond au terme de recherche.
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialties.some(specialty =>
      specialty.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // `handleSubmit` : Gère la soumission du formulaire, qu'il s'agisse d'ajouter ou de modifier un docteur.
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le comportement par défaut du formulaire (rechargement de la page).
    
    if (editingDoctor) {
      // Si `editingDoctor` n'est pas nul, nous sommes en mode modification.
      setDoctors(doctors.map(doctor => 
        doctor.id === editingDoctor.id // Trouve le docteur à modifier par son ID.
          ? { ...doctor, ...formData } // Met à jour le docteur avec les nouvelles données du formulaire.
          : doctor // Laisse les autres docteurs inchangés.
      ));
    } else {
      // Si `editingDoctor` est nul, nous sommes en mode ajout.
      const newDoctor = {
        id: Date.now().toString(), // Génère un ID unique (simple, pour démo).
        ...formData, // Copie toutes les données actuelles du formulaire.
        joinedAt: new Date().toISOString().split('T')[0] // Définit la date d'adhésion.
      };
      setDoctors([...doctors, newDoctor]); // Ajoute le nouveau docteur à la liste existante.
    }
    
    resetForm(); // Réinitialise le formulaire et ferme le modal après la soumission.
  };

  // `resetForm` : Réinitialise tous les champs du formulaire à leurs valeurs par défaut.
  // Cache également le modal et réinitialise `editingDoctor`.
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialties: [],
      services: [],
      schedule: { // Réinitialise le planning à ses valeurs par défaut.
        monday: { start: '08:00', end: '18:00', available: true },
        tuesday: { start: '08:00', end: '18:00', available: true },
        wednesday: { start: '08:00', end: '18:00', available: true },
        thursday: { start: '08:00', end: '18:00', available: true },
        friday: { start: '08:00', end: '18:00', available: true },
        saturday: { start: '00:00', end: '00:00', available: false },
        sunday: { start: '00:00', end: '00:00', available: false }
      },
      isActive: true,
      consultationFee: 50
    });
    setShowAddModal(false); // Cache le modal d'ajout/modification.
    setEditingDoctor(null); // S'assure que l'état d'édition est annulé.
  };

  // `handleEdit` : Prépare le modal pour l'édition d'un docteur spécifique.
  const handleEdit = (doctor) => {
    setEditingDoctor(doctor); // Définit le docteur actuel comme celui à éditer.
    setFormData({ // Pré-remplit le formulaire avec les données du docteur sélectionné.
      name: doctor.name,
      email: doctor.email,
      phone: doctor.phone,
      specialties: doctor.specialties,
      services: doctor.services,
      schedule: doctor.schedule,
      isActive: doctor.isActive,
      consultationFee: doctor.consultationFee
    });
    setShowAddModal(true); // Affiche le modal.
  };

  // `handleDelete` : Supprime un docteur de la liste après confirmation.
  const handleDelete = (id) => {
    // Utilise `window.confirm` pour une confirmation.
    // NOTE: Pour une meilleure UX, un modal de confirmation personnalisé est recommandé en production.
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce médecin ?')) {
      setDoctors(doctors.filter(doctor => doctor.id !== id)); // Crée une nouvelle liste sans le docteur supprimé.
    }
  };

  // `toggleSpecialty` : Gère l'ajout ou le retrait d'une spécialité à un docteur.
  const toggleSpecialty = (specialty) => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty) // Si la spécialité est déjà là, la retire.
        : [...prev.specialties, specialty] // Sinon, l'ajoute.
    }));
  };

  // `toggleService` : Gère l'ajout ou le retrait d'un service à un docteur.
  const toggleService = (service) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service) // Si le service est déjà là, le retire.
        : [...prev.services, service] // Sinon, l'ajoute.
    }));
  };

  // `updateSchedule` : Met à jour une partie spécifique du planning d'un docteur.
  const updateSchedule = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [day]: { // Met à jour le jour spécifique.
          ...prev.schedule[day],
          [field]: value // Met à jour le champ (start, end, available) avec la nouvelle valeur.
        }
      }
    }));
  };

  // Rendu du composant DoctorsManagement.
  return (
    // Conteneur principal avec espacement vertical entre les sections.
    <div className="doctors-management-container">
      {/* En-tête de la gestion des médecins */}
      <div className="doctor-header">
        <div>
          <h1 className="doctor-title">Gestion des Médecins</h1>
          <p className="doctor-description">Gérez les médecins et leurs plannings</p>
        </div>
        {/* Bouton pour ouvrir le modal d'ajout d'un nouveau médecin. */}
        <button
          onClick={() => { setShowAddModal(true); setEditingDoctor(null); }}
          className="add-doctor-button"
        >
          <Plus className="icon-small" /> {/* Icône Plus */}
          <span>Ajouter un médecin</span>
        </button>
      </div>

      {/* Section de recherche des médecins */}
      <div className="doctor-search-card">
        <div className="search-input-wrapper">
          <Search className="search-icon" /> {/* Icône de recherche */}
          <input
            type="text"
            placeholder="Rechercher un médecin ou une spécialité..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Section de la liste des médecins */}
      <div className="doctor-list-card">
        <div className="doctor-list-header">
          <h2 className="doctor-list-title">
            Médecins ({filteredDoctors.length})
          </h2>
        </div>
        <div className="doctor-items-container">
          {filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="doctor-item">
              <div className="doctor-item-content">
                <div className="doctor-avatar-wrapper">
                  <User className="doctor-avatar-icon" /> {/* Icône utilisateur pour l'avatar */}
                </div>
                <div className="doctor-info-details">
                  <div className="doctor-name-status">
                    <h3 className="doctor-item-name">{doctor.name}</h3>
                    {!doctor.isActive && (
                      <span className="doctor-inactive-tag">
                        Inactif
                      </span>
                    )}
                  </div>
                  
                  <div className="doctor-contact-info">
                    <div className="doctor-contact-item">
                      <Mail className="icon-small" />
                      <span>{doctor.email}</span>
                    </div>
                    <div className="doctor-contact-item">
                      <Phone className="icon-small" />
                      <span>{doctor.phone}</span>
                    </div>
                  </div>
                  
                  <div className="doctor-specialties">
                    <span className="info-label">Spécialités:</span> {doctor.specialties.join(', ')}
                  </div>
                  
                  <div className="doctor-services">
                    <span className="info-label">Services:</span> {doctor.services.join(', ')}
                  </div>
                  
                  <div className="doctor-fees-joined">
                    <span className="info-label">Tarif consultation:</span> <span className="fee-value">€{doctor.consultationFee}</span>
                    <span className="separator">•</span>
                    <span className="info-label">Membre depuis:</span> {new Date(doctor.joinedAt).toLocaleDateString('fr-FR')}
                  </div>
                </div>
              </div>
              
              <div className="doctor-actions">
                <button
                  onClick={() => handleEdit(doctor)}
                  className="doctor-action-button edit-button"
                >
                  <Edit className="icon-small" />
                </button>
                <button
                  onClick={() => handleDelete(doctor.id)}
                  className="doctor-action-button delete-button"
                >
                  <Trash2 className="icon-small" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal d'ajout/modification de docteur */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-card modal-card-lg"> {/* Utilise une classe pour grande taille */}
            <div className="modal-header">
              <h3 className="modal-title">
                {editingDoctor ? 'Modifier le médecin' : 'Nouveau médecin'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              {/* Informations personnelles */}
              <div className="form-section">
                <h4 className="form-section-title">Informations personnelles</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Nom complet *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Téléphone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Tarif consultation (€) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.consultationFee}
                      onChange={(e) => setFormData(prev => ({ ...prev, consultationFee: parseFloat(e.target.value) }))}
                      className="form-input"
                    />
                  </div>
                </div>
              </div>
              
              {/* Spécialités */}
              <div className="form-section">
                <h4 className="form-section-title">Spécialités *</h4>
                <div className="checkbox-grid checkbox-grid-3-cols"> {/* Nouvelle classe pour la grille à 3 colonnes */}
                  {specialties.map(specialty => (
                    <label key={specialty} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.specialties.includes(specialty)}
                        onChange={() => toggleSpecialty(specialty)}
                        className="form-checkbox"
                      />
                      <span className="checkbox-text">{specialty}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Services */}
              <div className="form-section">
                <h4 className="form-section-title">Services proposés *</h4>
                <div className="checkbox-grid checkbox-grid-3-cols"> {/* Nouvelle classe pour la grille à 3 colonnes */}
                  {services.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.services.includes(service)}
                        onChange={() => toggleService(service)}
                        className="form-checkbox"
                      />
                      <span className="checkbox-text">{service}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Planning */}
              <div className="form-section">
                <h4 className="form-section-title">Planning hebdomadaire</h4>
                <div className="schedule-list">
                  {weekDays.map(day => (
                    <div key={day.key} className="schedule-item">
                      <div className="schedule-day-toggle">
                        <label className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={formData.schedule[day.key].available}
                            onChange={(e) => updateSchedule(day.key, 'available', e.target.checked)}
                            className="form-checkbox"
                          />
                          <span className="checkbox-text font-medium">{day.label}</span>
                        </label>
                      </div>
                      
                      {formData.schedule[day.key].available && (
                        <div className="schedule-time-inputs">
                          <input
                            type="time"
                            value={formData.schedule[day.key].start}
                            onChange={(e) => updateSchedule(day.key, 'start', e.target.value)}
                            className="form-input time-input"
                          />
                          <span className="time-separator">à</span>
                          <input
                            type="time"
                            value={formData.schedule[day.key].end}
                            onChange={(e) => updateSchedule(day.key, 'end', e.target.value)}
                            className="form-input time-input"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Checkbox Médecin actif */}
              <div className="form-group-checkbox">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                  className="form-checkbox"
                />
                <label htmlFor="isActive" className="form-label-checkbox">
                  Médecin actif
                </label>
              </div>
              
              {/* Boutons d'action du modal */}
              <div className="modal-actions">
                <button
                  type="button"
                  onClick={resetForm}
                  className="modal-button cancel-button"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="modal-button submit-button"
                >
                  {editingDoctor ? 'Modifier' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorsManagement; // Exporte le composant pour utilisation.
