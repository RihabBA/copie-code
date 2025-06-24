
const mongoose = require('mongoose');

/**
 * Schéma pour les catégories de livres
 * Permet de classer les livres par genre
 */
const categorySchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: [true, 'Le nom de la catégorie est requis'], 
      unique: true,
      trim: true
    },
    icon: { 
      type: String, 
      required: [true, 'L\'icône est requise']
    },
    color: { 
      type: String, 
      required: [true, 'La couleur est requise'],
      default: 'bg-blue-100 text-blue-800'
    },
    description: {
      type: String,
      default: ''
    }
  },
  { 
    timestamps: true 
  }
);

module.exports = mongoose.model('Category', categorySchema);
