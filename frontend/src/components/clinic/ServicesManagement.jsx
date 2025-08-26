import React, { useState } from 'react'; // Importe React et le hook useState pour gérer l'état local
import { Plus, Edit, Trash2, Users, DollarSign, Clock, Search } from 'lucide-react'; // Importe les icônes nécessaires de Lucide React

// La structure d'un service médical est implicite dans les objets JavaScript.
// Pas besoin d'interface TypeScript en JS.

// Données initiales pour les services médicaux, utilisées pour peupler le tableau au démarrage.
const initialServices = [
  {
    id: '1',
    name: 'Consultation générale',
    description: 'Consultation médicale générale avec examen clinique',
    duration: 30,
    price: 50,
    doctors: ['Dr. Martin', 'Dr. Dubois'],
    category: 'Médecine générale',
    isActive: true,
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'Consultation cardiologie',
    description: 'Consultation spécialisée en cardiologie avec ECG',
    duration: 45,
    price: 80,
    doctors: ['Dr. Leroy'],
    category: 'Cardiologie',
    isActive: true,
    createdAt: '2024-01-01'
  },
  {
    id: '3',
    name: 'Consultation dermatologie',
    description: 'Examen dermatologique complet',
    duration: 30,
    price: 65,
    doctors: ['Dr. Bernard'],
    category: 'Dermatologie',
    isActive: true,
    createdAt: '2024-01-01'
  },
  {
    id: '4',
    name: 'Échographie abdominale',
    description: 'Échographie de l\'abdomen complet',
    duration: 60,
    price: 120,
    doctors: ['Dr. Petit'],
    category: 'Imagerie',
    isActive: true,
    createdAt: '2024-01-01'
  }
];

// Liste des catégories de services disponibles pour le filtre et le formulaire.
const categories = [
  'Médecine générale',
  'Cardiologie',
  'Dermatologie',
  'Imagerie',
  'Pédiatrie',
  'Gynécologie',
  'Orthopédie'
];

// Liste des médecins disponibles pouvant être assignés aux services.
const availableDoctors = [
  'Dr. Martin',
  'Dr. Leroy',
  'Dr. Bernard',
  'Dr. Petit',
  'Dr. Dubois',
  'Dr. Moreau'
];

// Composant fonctionnel principal pour la gestion des services médicaux.
const ServicesManagement = () => {
  // `services` : État qui gère la liste de tous les services.
  const [services, setServices] = useState(initialServices);
  // `searchTerm` : État pour le texte entré dans le champ de recherche.
  const [searchTerm, setSearchTerm] = useState('');
  // `selectedCategory` : État pour la catégorie sélectionnée dans le filtre déroulant.
  const [selectedCategory, setSelectedCategory] = useState('');
  // `showAddModal` : État booléen pour contrôler la visibilité du modal d'ajout/modification.
  const [showAddModal, setShowAddModal] = useState(false);
  // `editingService` : Stocke le service actuellement en cours d'édition (ou null si en mode ajout).
  const [editingService, setEditingService] = useState(null);
  // `formData` : État qui stocke les données du formulaire d'ajout/modification de service.
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: 30,
    price: 0,
    doctors: [], // Assure que c'est un tableau de chaînes
    category: '',
    isActive: true
  });

  // `filteredServices` : Tableau des services filtrés basés sur `searchTerm` et `selectedCategory`.
  // Cette variable est recalculée à chaque fois que `services`, `searchTerm` ou `selectedCategory` change.
  const filteredServices = services.filter(service => {
    // Vérifie si le nom ou la description du service correspond au terme de recherche.
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchTerm.toLowerCase());
    // Vérifie si la catégorie du service correspond à la catégorie sélectionnée, ou si aucune catégorie n'est sélectionnée.
    const matchesCategory = !selectedCategory || service.category === selectedCategory;
    return matchesSearch && matchesCategory; // Le service doit correspondre aux deux critères.
  });

  // `handleSubmit` : Gère la soumission du formulaire, qu'il s'agisse d'ajouter ou de modifier un service.
  const handleSubmit = (e) => { // Supprimé `: React.FormEvent`
    e.preventDefault(); // Empêche le comportement par défaut du formulaire (rechargement de la page).
    
    if (editingService) {
      // Si `editingService` n'est pas nul, nous sommes en mode modification.
      setServices(services.map(service => 
        service.id === editingService.id // Trouve le service à modifier par son ID.
          ? { ...service, ...formData } // Met à jour le service avec les nouvelles données du formulaire.
          : service // Laisse les autres services inchangés.
      ));
    } else {
      // Si `editingService` est nul, nous sommes en mode ajout.
      const newService = { // Supprimé `: MedicalService`
        id: Date.now().toString(), // Génère un ID unique (simple, pour démo).
        ...formData, // Copie toutes les données actuelles du formulaire.
        createdAt: new Date().toISOString().split('T')[0] // Définit la date de création.
      };
      setServices([...services, newService]); // Ajoute le nouveau service à la liste existante.
    }
    
    resetForm(); // Réinitialise le formulaire et ferme le modal après la soumission.
  };

  // `resetForm` : Réinitialise tous les champs du formulaire à leurs valeurs par défaut.
  // Cache également le modal et réinitialise `editingService`.
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      duration: 30,
      price: 0,
      doctors: [],
      category: '',
      isActive: true
    });
    setShowAddModal(false); // Cache le modal d'ajout/modification.
    setEditingService(null); // S'assure que l'état d'édition est annulé.
  };

  // `handleEdit` : Prépare le modal pour l'édition d'un service spécifique.
  const handleEdit = (service) => { // Supprimé `: MedicalService`
    setEditingService(service); // Définit le service actuel comme celui à éditer.
    setFormData({ // Pré-remplit le formulaire avec les données du service sélectionné.
      name: service.name,
      description: service.description,
      duration: service.duration,
      price: service.price,
      doctors: service.doctors,
      category: service.category,
      isActive: service.isActive
    });
    setShowAddModal(true); // Affiche le modal.
  };

  // `handleDelete` : Supprime un service de la liste après confirmation.
  const handleDelete = (id) => { // Supprimé `: string`
    // Utilise `window.confirm` pour une confirmation.
    // NOTE: Pour une meilleure UX, un modal de confirmation personnalisé est recommandé en production.
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
      setServices(services.filter(service => service.id !== id)); // Crée une nouvelle liste sans le service supprimé.
    }
  };

  // `toggleDoctorSelection` : Gère l'ajout ou le retrait d'un médecin à un service.
  const toggleDoctorSelection = (doctor) => { // Supprimé `: string`
    setFormData(prev => ({
      ...prev,
      doctors: prev.doctors.includes(doctor)
        ? prev.doctors.filter(d => d !== doctor) // Si le médecin est déjà là, le retire.
        : [...prev.doctors, doctor] // Sinon, l'ajoute.
    }));
  };

  // Rendu du composant ServicesManagement.
  return (
    // Conteneur principal avec espacement vertical entre les sections.
    <div className="services-management-container">
      {/* Section de l'en-tête du tableau de bord */}
      <div className="service-header">
        <div>
          <h1 className="service-title">Gestion des Services</h1>
          <p className="service-description">Gérez les services médicaux et leurs tarifs</p>
        </div>
        {/* Bouton pour ouvrir le modal d'ajout d'un nouveau service. */}
        <button
          onClick={() => { setShowAddModal(true); setEditingService(null); }}
          className="add-service-button"
        >
          <Plus className="icon-small" /> {/* Icône Plus */}
          <span>Nouveau service</span>
        </button>
      </div>

      {/* Section des filtres de recherche et de catégorie */}
      <div className="filter-card">
        <div className="filter-controls">
          <div className="search-input-wrapper">
            <Search className="search-icon" /> {/* Icône de recherche */}
            <input
              type="text"
              placeholder="Rechercher un service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            <option value="">Toutes les catégories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Section de la liste des services médicaux */}
      <div className="service-list-card">
        <div className="service-list-header">
          <h2 className="service-list-title">
            Services médicaux ({filteredServices.length})
          </h2>
        </div>

        <div className="service-items-container">
          {/* Mappe sur les services filtrés pour afficher chaque service individuellement */}
          {filteredServices.map((service) => (
            <div key={service.id} className="service-item">
              <div className="service-details">
                <div className="service-name-tags">
                  <h3 className="service-item-name">{service.name}</h3>
                  <span className="service-category-tag">{service.category}</span>
                  {!service.isActive && (
                    <span className="service-inactive-tag">Inactif</span>
                  )}
                </div>
                
                <p className="service-description-text">{service.description}</p>
                
                <div className="service-info-row">
                  <div className="service-info-item">
                    <Clock className="icon-small" />
                    <span>{service.duration} min</span>
                  </div>
                  <div className="service-info-item">
                    <DollarSign className="icon-small" />
                    <span className="service-price">€{service.price}</span>
                  </div>
                  <div className="service-info-item">
                    <Users className="icon-small" />
                    <span>{service.doctors.length} médecin(s)</span>
                  </div>
                </div>
                
                <div className="service-doctors-list">
                  <p>
                    <span className="service-doctors-label">Médecins:</span> {service.doctors.join(', ')}
                  </p>
                </div>
              </div>
              
              {/* Boutons d'action pour chaque service (éditer, supprimer) */}
              <div className="service-actions">
                <button
                  onClick={() => handleEdit(service)}
                  className="service-action-button edit-button"
                >
                  <Edit className="icon-small" />
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="service-action-button delete-button"
                >
                  <Trash2 className="icon-small" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal d'ajout/modification de service */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingService ? 'Modifier le service' : 'Nouveau service médical'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-grid">
                {/* Champ Nom du service */}
                <div className="form-group">
                  <label className="form-label">Nom du service *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                  />
                </div>
                
                {/* Champ Catégorie */}
                <div className="form-group">
                  <label className="form-label">Catégorie *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="form-select"
                  >
                    <option value="">Sélectionner une catégorie</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Champ Description */}
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="form-textarea"
                />
              </div>
              
              <div className="form-grid">
                {/* Champ Durée */}
                <div className="form-group">
                  <label className="form-label">Durée (minutes) *</label>
                  <input
                    type="number"
                    required
                    min="15"
                    max="180"
                    step="15"
                    value={formData.duration}
                    onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value, 10) }))} // Convertit en entier
                    className="form-input"
                  />
                </div>
                
                {/* Champ Prix */}
                <div className="form-group">
                  <label className="form-label">Prix (€) *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))} // Convertit en flottant
                    className="form-input"
                  />
                </div>
              </div>
              
              {/* Section Médecins assignés */}
              <div className="form-group">
                <label className="form-label mb-doctors">Médecins assignés *</label>
                <div className="doctors-checkbox-grid">
                  {availableDoctors.map(doctor => (
                    <label key={doctor} className="doctor-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.doctors.includes(doctor)}
                        onChange={() => toggleDoctorSelection(doctor)}
                        className="doctor-checkbox"
                      />
                      <span className="doctor-name">{doctor}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Checkbox Service actif */}
              <div className="form-group-checkbox">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                  className="form-checkbox"
                />
                <label htmlFor="isActive" className="form-label-checkbox">
                  Service actif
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
                  {editingService ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesManagement; // Exporte le composant pour utilisation.
