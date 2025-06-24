
const mongoose = require('mongoose');

/**
 * Schéma pour les éditeurs
 * Les éditeurs peuvent publier des livres et organiser des événements
 */
const publisherSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: [true, 'Le nom est requis'],
      unique: true,
      trim: true
    },
    description: { 
      type: String, 
      required: [true, 'La description est requise'] 
    },
    logo: { 
      type: String, 
      required: [true, 'Le logo est requis'] 
    },
    founded: { 
      type: Number, 
      required: [true, 'L\'année de fondation est requise'] 
    },
    location: { 
      type: String, 
      required: [true, 'La localisation est requise'] 
    },
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      required: [true, 'L\'utilisateur associé est requis'] 
    },
    website: {
      type: String
    },
    contactEmail: {
      type: String,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez fournir un email valide']
    }
  },
  { 
    timestamps: true 
  }
);

module.exports = mongoose.model('Publisher', publisherSchema);
