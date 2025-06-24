
const mongoose = require('mongoose');

/**
 * Types de livres disponibles sur la plateforme
 */
const BookTypes = {
  EBOOK: 'ebook',
  AUDIOBOOK: 'audiobook',
  PRINT: 'print'
};

/**
 * Schéma pour les livres
 */
const bookSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: [true, 'Le titre est requis'],
      trim: true
    },
    author: { 
      type: String, 
      required: [true, 'L\'auteur est requis'],
      trim: true
    },
    description: { 
      type: String, 
      required: [true, 'La description est requise'] 
    },
    price: { 
      type: Number, 
      required: [true, 'Le prix est requis'],
      min: [0, 'Le prix ne peut pas être négatif']
    },
    categoryId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Category', 
      required: [true, 'La catégorie est requise'] 
    },
    publisherId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Publisher', 
      required: [true, 'L\'éditeur est requis'] 
    },
    type: { 
      type: String, 
      enum: Object.values(BookTypes), 
      required: [true, 'Le type est requis'] 
    },
    coverUrl: { 
      type: String, 
      required: [true, 'L\'image de couverture est requise'] 
    },
    bookFileUrl: { 
      type: String, 
      required: [true, 'Le fichier du livre est requis'] 
    },
    rating: { 
      type: Number, 
      default: 0,
      min: 0,
      max: 5
    },
    reviews: [
      {
        userId: { 
          type: mongoose.Schema.Types.ObjectId, 
          ref: 'User', 
          required: true 
        },
        name: { 
          type: String, 
          required: true 
        },
        rating: { 
          type: Number, 
          required: true,
          min: 1,
          max: 5
        },
        comment: { 
          type: String, 
          required: true 
        },
        date: { 
          type: Date, 
          default: Date.now 
        }
      }
    ],
    language: {
      type: String,
      default: 'Français'
    },
    numPages: {
      type: Number,
      min: 1
    },
    publicationDate: {
      type: Date
    },
    isbn: {
      type: String
    }
  },
  { 
    timestamps: true 
  }
);

const Book = mongoose.model('Book', bookSchema);

module.exports = { Book, BookTypes };
