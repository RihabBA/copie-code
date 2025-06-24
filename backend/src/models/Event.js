
const mongoose = require('mongoose');

/**
 * Schéma pour les événements
 * Permet aux éditeurs d'organiser des événements littéraires
 */
const eventSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: [true, 'Le titre est requis'],
      trim: true 
    },
    description: { 
      type: String, 
      required: [true, 'La description est requise'] 
    },
    date: { 
      type: Date, 
      required: [true, 'La date est requise'] 
    },
    location: { 
      type: String, 
      required: [true, 'La localisation est requise'] 
    },
    category: { 
      type: String, 
      required: [true, 'La catégorie est requise'] 
    },
    publisherId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Publisher', 
      required: [true, 'L\'éditeur est requis'] 
    },
    image: { 
      type: String 
    },
    imagePublicId: { 
      type: String 
    },
    attendees: [{ 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User' 
    }],
    capacity: {
      type: Number,
      min: [0, 'La capacité ne peut pas être négative']
    },
    isVirtual: {
      type: Boolean,
      default: false
    },
    virtualLink: {
      type: String
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { 
    timestamps: true 
  }
);

module.exports = mongoose.model('Event', eventSchema);
