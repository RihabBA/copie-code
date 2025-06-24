
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { User, UserRoles } = require('../models/User');
const Category = require('../models/Category');
const Publisher = require('../models/Publisher');
const { Book, BookTypes } = require('../models/Book');
const Event = require('../models/Event');
const News = require('../models/News');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');

// Configuration
dotenv.config();

// Données de démonstration

// Utilisateurs
const users = [
  {
    name: 'Admin Bookly',
    email: 'admin@bookly.com',
    password: 'admin123',
    role: UserRoles.ADMIN,
    isVerified: true
  },
  {
    name: 'Éditions Modernes',
    email: 'publisher@bookly.com',
    password: 'publisher123',
    role: UserRoles.PUBLISHER,
    isVerified: true
  },
  {
    name: 'Lecteur Test',
    email: 'reader@bookly.com',
    password: 'reader123',
    role: UserRoles.READER,
    isVerified: true,
    preferences: {
      favoriteGenres: ['Fiction', 'Science'],
      preferredFormat: 'ebook',
      language: 'fr',
      notifications: true
    }
  }
];

// Catégories
const categories = [
  {
    name: "Fiction",
    icon: "📚",
    color: "bg-blue-100 text-blue-800",
    description: "Romans et récits fictifs"
  },
  {
    name: "Business",
    icon: "💼",
    color: "bg-green-100 text-green-800",
    description: "Livres sur l'entrepreneuriat et le management"
  },
  {
    name: "Science",
    icon: "🔬",
    color: "bg-purple-100 text-purple-800",
    description: "Ouvrages scientifiques et de vulgarisation"
  },
  {
    name: "Biographie",
    icon: "👤",
    color: "bg-yellow-100 text-yellow-800",
    description: "Récits de vie et autobiographies"
  },
  {
    name: "Développement personnel",
    icon: "🌱",
    color: "bg-pink-100 text-pink-800",
    description: "Livres pour améliorer sa vie et son bien-être"
  }
];

// Fonction pour importer les données
const importData = async () => {
  try {
    // Connexion à la base de données
    await connectDB();
    
    // Nettoyer la base de données
    await User.deleteMany();
    await Category.deleteMany();
    await Publisher.deleteMany();
    await Book.deleteMany();
    await Event.deleteMany();
    await News.deleteMany();
    
    console.log('Base de données nettoyée');

    // Créer les utilisateurs avec hashage des mots de passe
    const createdUsers = [];
    for (const user of users) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(user.password, salt);
      
      const newUser = await User.create({
        ...user,
        password: hashedPassword
      });
      
      createdUsers.push(newUser);
    }
    
    console.log('Utilisateurs importés');
    
    const adminUser = createdUsers[0];
    const publisherUser = createdUsers[1];
    const readerUser = createdUsers[2];

    // Créer les catégories
    const createdCategories = await Category.insertMany(categories);
    console.log('Catégories importées');

    // Créer un éditeur
    const publisher = await Publisher.create({
      name: 'Éditions Modernes',
      description: 'Maison d\'édition spécialisée dans la littérature contemporaine et les classiques.',
      logo: 'https://via.placeholder.com/150',
      founded: 1985,
      location: 'Paris, France',
      userId: publisherUser._id,
      website: 'https://www.editionsmodernes.com',
      contactEmail: 'contact@editionsmodernes.com'
    });
    console.log('Éditeur importé');

    // Créer quelques livres
    const books = [
      {
        title: 'La Grande Aventure',
        author: 'Jean Dupont',
        description: 'Un voyage épique à travers des territoires inexplorés.',
        price: 19.99,
        categoryId: createdCategories[0]._id, // Fiction
        publisherId: publisher._id,
        type: BookTypes.PRINT,
        coverUrl: 'https://via.placeholder.com/300x450',
        bookFileUrl: 'https://example.com/books/grande-aventure.pdf',
        language: 'Français',
        numPages: 320,
        publicationDate: new Date('2021-01-15'),
        isbn: '978-3-16-148410-0'
      },
      {
        title: 'Stratégies d\'Entreprise',
        author: 'Marie Martin',
        description: 'Approches modernes de la gestion d\'entreprise.',
        price: 24.99,
        categoryId: createdCategories[1]._id, // Business
        publisherId: publisher._id,
        type: BookTypes.EBOOK,
        coverUrl: 'https://via.placeholder.com/300x450',
        bookFileUrl: 'https://example.com/books/strategies-entreprise.epub',
        language: 'Français',
        numPages: 250,
        publicationDate: new Date('2022-03-20'),
        isbn: '978-1-56619-909-4'
      },
      {
        title: 'L\'Univers Expliqué',
        author: 'Pierre Savant',
        description: 'Une exploration fascinante des mystères de notre univers.',
        price: 15.99,
        categoryId: createdCategories[2]._id, // Science
        publisherId: publisher._id,
        type: BookTypes.AUDIOBOOK,
        coverUrl: 'https://via.placeholder.com/300x450',
        bookFileUrl: 'https://example.com/books/univers-explique.mp3',
        language: 'Français',
        numPages: null,
        publicationDate: new Date('2022-07-10'),
        isbn: '978-3-16-148411-7'
      }
    ];

    await Book.insertMany(books);
    console.log('Livres importés');

    // Créer quelques événements
    const events = [
      {
        title: 'Salon du Livre d\'Été',
        description: 'Rejoignez-nous pour le salon annuel du livre d\'été avec des dédicaces et des lectures d\'auteurs.',
        image: 'https://via.placeholder.com/800x400',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 15), // 15 jours dans le futur
        endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 17), // 17 jours dans le futur
        location: 'Jardin des Tuileries, Paris',
        category: 'Salon',
        publisherId: publisher._id,
        attendees: [readerUser._id],
        virtual: false
      },
      {
        title: 'Conférence en ligne: L\'avenir de l\'édition',
        description: 'Une discussion virtuelle sur l\'évolution de l\'industrie de l\'édition à l\'ère numérique.',
        image: 'https://via.placeholder.com/800x400',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 jours dans le futur
        location: 'En ligne',
        category: 'Conférence',
        publisherId: publisher._id,
        virtual: true,
        meetingLink: 'https://zoom.us/j/123456789'
      }
    ];

    await Event.insertMany(events);
    console.log('Événements importés');

    // Créer quelques actualités
    const news = [
      {
        title: 'Nouveautés du mois',
        content: 'Découvrez les nouvelles parutions du mois de vos auteurs préférés.',
        image: 'https://via.placeholder.com/800x400',
        author: adminUser._id,
        tags: ['nouveautés', 'fiction', 'non-fiction'],
        summary: 'Les dernières sorties littéraires du mois'
      },
      {
        title: 'Interview exclusive avec Jean Dupont',
        content: 'Notre entretien avec l\'auteur de "La Grande Aventure" à propos de son processus créatif.',
        image: 'https://via.placeholder.com/800x400',
        author: publisherUser._id,
        tags: ['interview', 'auteur', 'fiction'],
        summary: 'Plongez dans l\'univers créatif de Jean Dupont'
      }
    ];

    await News.insertMany(news);
    console.log('Actualités importées');

    console.log('Importation des données terminée avec succès !');
    process.exit();
  } catch (error) {
    console.error(`Erreur: ${error.message}`);
    process.exit(1);
  }
};

// Exécution de la fonction d'importation
importData();
