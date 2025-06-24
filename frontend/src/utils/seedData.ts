
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import Category from '../models/Category';
import Publisher from '../models/Publisher';
import Book from '../models/Book';
import Event from '../models/Event';
import News from '../models/News';
import connectDB from '../config/db';

// Configuration
dotenv.config();

// Données de démonstration
const users = [
  {
    name: 'Demo Reader',
    email: 'reader@bookly.com',
    password: 'password123',
    role: 'reader',
    preferences: {
      favoriteGenres: ['fiction', 'science', 'biography'],
      preferredLanguage: 'en'
    }
  },
  {
    name: 'Demo Publisher',
    email: 'publisher@bookly.com',
    password: 'password123',
    role: 'publisher'
  },
  {
    name: 'Demo Admin',
    email: 'admin@bookly.com',
    password: 'password123',
    role: 'admin'
  }
];

const categories = [
  {
    name: "Fiction",
    icon: "📚",
    color: "bg-blue-100 text-blue-800"
  },
  {
    name: "Business",
    icon: "💼",
    color: "bg-green-100 text-green-800"
  },
  {
    name: "Science",
    icon: "🔬",
    color: "bg-purple-100 text-purple-800"
  },
  {
    name: "Biography",
    icon: "👤",
    color: "bg-yellow-100 text-yellow-800"
  },
  {
    name: "Self-Help",
    icon: "🌱",
    color: "bg-pink-100 text-pink-800"
  }
];

// Fonction pour importer les données
const importData = async () => {
  try {
    await connectDB();
    
    // Nettoyer la base de données
    await User.deleteMany();
    await Category.deleteMany();
    await Publisher.deleteMany();
    await Book.deleteMany();
    await Event.deleteMany();
    await News.deleteMany();

    // Créer les utilisateurs
    const createdUsers = await User.insertMany(users);
    console.log('Users imported!');
    
    const adminUser = createdUsers[2]._id;
    const publisherUser = createdUsers[1]._id;

    // Créer les catégories
    const createdCategories = await Category.insertMany(categories);
    console.log('Categories imported!');

    // Créer un éditeur
    const publisher = await Publisher.create({
      name: 'Novel Horizons',
      description: 'Specializing in contemporary fiction and literary classics.',
      logo: 'https://via.placeholder.com/150',
      founded: 1985,
      location: 'New York, USA',
      userId: publisherUser
    });
    console.log('Publisher imported!');

    // Créer quelques livres
    const books = [
      {
        title: 'The Great Adventure',
        author: 'John Smith',
        description: 'An epic journey through uncharted territories.',
        coverImage: 'https://via.placeholder.com/300x450',
        price: 12.99,
        publisherId: publisher._id,
        categoryId: createdCategories[0]._id, // Fiction
        type: 'physical',
        isbn: '978-3-16-148410-0',
        publicationDate: new Date('2021-01-15'),
        language: 'English',
        pages: 320
      },
      {
        title: 'Business Strategies',
        author: 'Emma Johnson',
        description: 'Modern approaches to business management.',
        coverImage: 'https://via.placeholder.com/300x450',
        price: 24.99,
        publisherId: publisher._id,
        categoryId: createdCategories[1]._id, // Business
        type: 'ebook',
        isbn: '978-1-56619-909-4',
        publicationDate: new Date('2022-03-20'),
        language: 'English',
        pages: 250,
        fileUrl: 'https://example.com/ebooks/business-strategies.pdf'
      }
    ];

    await Book.insertMany(books);
    console.log('Books imported!');

    // Créer quelques événements
    const events = [
      {
        title: 'Summer Book Fair',
        description: 'Join us for the annual summer book fair with author signings and readings.',
        image: 'https://via.placeholder.com/800x400',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10), // 10 jours dans le futur
        location: 'Central Park, New York',
        organizer: publisher._id,
        attendees: []
      }
    ];

    await Event.insertMany(events);
    console.log('Events imported!');

    // Créer quelques actualités
    const news = [
      {
        title: 'New Releases This Month',
        content: 'Check out the exciting new releases coming this month from your favorite authors.',
        image: 'https://via.placeholder.com/800x400',
        author: adminUser,
        tags: ['new releases', 'fiction', 'non-fiction']
      }
    ];

    await News.insertMany(news);
    console.log('News imported!');

    console.log('Data import completed successfully!');
    process.exit();
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
