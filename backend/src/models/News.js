
const mongoose = require('mongoose');

/**
 * Schéma pour les actualités
 * Permet aux éditeurs et admins de publier des articles
 */
const newsSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: [true, 'Le titre est requis'],
      trim: true 
    },
    content: { 
      type: String, 
      required: [true, 'Le contenu est requis'] 
    },
    summary: {
      type: String,
      maxlength: [200, 'Le résumé ne peut pas dépasser 200 caractères']
    },
    image: { 
      type: String, 
      required: [true, 'L\'image est requise'] 
    },
    imagePublicId: {
      type: String
    },
    author: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      required: [true, 'L\'auteur est requis'] 
    },
    tags: [{ 
      type: String 
    }],
    isPublished: {
      type: Boolean,
      default: true
    },
    views: {
      type: Number,
      default: 0
    }
  },
  { 
    timestamps: true 
  }
);

module.exports = mongoose.model('News', newsSchema);
