
const { Book, BookTypes } = require('../models/Book');
const Category = require('../models/Category');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');
const path = require('path');

/**
 * @desc    Obtenir tous les livres
 * @route   GET /api/books
 * @access  Public
 */
const getBooks = async (req, res) => {
  try {
    const { type, category, publisher, search, sort, page = 1, limit = 10 } = req.query;
    
    // Construire le filtre
    const filter = {};
    
    if (type) {
      filter.type = type;
    }
    
    if (category) {
      filter.categoryId = category;
    }
    
    if (publisher) {
      filter.publisherId = publisher;
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Pagination
    const skip = (page - 1) * limit;
    
    // Trier
    let sortOption = {};
    if (sort) {
      const [field, order] = sort.split(':');
      sortOption[field] = order === 'desc' ? -1 : 1;
    } else {
      sortOption = { createdAt: -1 };
    }
    
    // Exécuter la requête
    const books = await Book.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit))
      .populate('categoryId', 'name icon color')
      .populate('publisherId', 'name logo');
    
    // Compter le nombre total de livres
    const total = await Book.countDocuments(filter);
    
    res.json({
      books,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Obtenir un livre par ID
 * @route   GET /api/books/:id
 * @access  Public
 */
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('categoryId', 'name icon color')
      .populate('publisherId', 'name logo');
    
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Livre non trouvé' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Créer un nouveau livre
 * @route   POST /api/books
 * @access  Private/Admin/Publisher
 */
const createBook = async (req, res) => {
  try {
    const { 
      title, 
      author, 
      description, 
      price, 
      categoryId, 
      publisherId, 
      type, 
      language,
      numPages,
      publicationDate,
      isbn
    } = req.body;

    // Vérifier si la catégorie existe
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(400).json({ message: 'Catégorie invalide' });
    }
    
    // Vérifier si le type est valide
    if (!Object.values(BookTypes).includes(type)) {
      return res.status(400).json({ message: 'Type de livre invalide' });
    }
    
    // Si l'utilisateur est un éditeur, vérifier qu'il est le propriétaire de l'éditeur
    if (req.user.role === 'publisher' && String(req.user._id) !== String(publisherId)) {
      return res.status(403).json({ message: 'Vous ne pouvez pas ajouter un livre pour cet éditeur' });
    }
    
    // Vérifier si les fichiers ont été uploadés
    if (!req.files || !req.files.cover || !req.files.book) {
      return res.status(400).json({ message: 'La couverture et le fichier du livre sont requis' });
    }
    
    // Upload vers Cloudinary
    let coverResult, bookResult;
    
    try {
      // Upload de la couverture
      coverResult = await cloudinary.uploader.upload(req.files.cover[0].path, {
        folder: 'bookly/covers'
      });
      
      // Upload du livre
      bookResult = await cloudinary.uploader.upload(req.files.book[0].path, {
        folder: 'bookly/books',
        resource_type: 'auto'
      });
      
      // Supprimer les fichiers temporaires
      fs.unlinkSync(req.files.cover[0].path);
      fs.unlinkSync(req.files.book[0].path);
    } catch (error) {
      console.error('Erreur Cloudinary:', error);
      return res.status(500).json({ message: 'Erreur lors de l\'upload des fichiers' });
    }
    
    // Créer le livre
    const book = await Book.create({
      title,
      author,
      description,
      price,
      categoryId,
      publisherId,
      type,
      coverUrl: coverResult.secure_url,
      bookFileUrl: bookResult.secure_url,
      language: language || 'Français',
      numPages: numPages || undefined,
      publicationDate: publicationDate || undefined,
      isbn: isbn || undefined
    });
    
    res.status(201).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Mettre à jour un livre
 * @route   PUT /api/books/:id
 * @access  Private/Admin/Publisher
 */
const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({ message: 'Livre non trouvé' });
    }
    
    // Vérifier les permissions
    if (
      req.user.role === 'publisher' &&
      String(req.user._id) !== String(book.publisherId)
    ) {
      return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à modifier ce livre' });
    }
    
    // Mise à jour des champs textuels
    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    book.description = req.body.description || book.description;
    book.price = req.body.price || book.price;
    book.categoryId = req.body.categoryId || book.categoryId;
    book.publisherId = req.body.publisherId || book.publisherId;
    book.type = req.body.type || book.type;
    book.language = req.body.language || book.language;
    book.numPages = req.body.numPages || book.numPages;
    book.publicationDate = req.body.publicationDate || book.publicationDate;
    book.isbn = req.body.isbn || book.isbn;
    
    // Gestion des uploads de fichiers
    if (req.files) {
      // Si une nouvelle couverture est fournie
      if (req.files.cover) {
        const coverResult = await cloudinary.uploader.upload(req.files.cover[0].path, {
          folder: 'bookly/covers'
        });
        
        book.coverUrl = coverResult.secure_url;
        fs.unlinkSync(req.files.cover[0].path);
      }
      
      // Si un nouveau fichier de livre est fourni
      if (req.files.book) {
        const bookResult = await cloudinary.uploader.upload(req.files.book[0].path, {
          folder: 'bookly/books',
          resource_type: 'auto'
        });
        
        book.bookFileUrl = bookResult.secure_url;
        fs.unlinkSync(req.files.book[0].path);
      }
    }
    
    const updatedBook = await book.save();
    
    res.json(updatedBook);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Supprimer un livre
 * @route   DELETE /api/books/:id
 * @access  Private/Admin
 */
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({ message: 'Livre non trouvé' });
    }
    
    // Vérifier les permissions
    if (
      req.user.role === 'publisher' &&
      String(req.user._id) !== String(book.publisherId)
    ) {
      return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à supprimer ce livre' });
    }
    
    await book.deleteOne();
    
    res.json({ message: 'Livre supprimé avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Obtenir les livres par éditeur
 * @route   GET /api/books/publisher/:publisherId
 * @access  Public
 */
const getBooksByPublisher = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
    
    const books = await Book.find({ publisherId: req.params.publisherId })
      .populate('categoryId', 'name icon color')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Book.countDocuments({ publisherId: req.params.publisherId });
    
    res.json({
      books,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Obtenir les livres par catégorie
 * @route   GET /api/books/category/:categoryId
 * @access  Public
 */
const getBooksByCategory = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
    
    const books = await Book.find({ categoryId: req.params.categoryId })
      .populate('publisherId', 'name logo')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Book.countDocuments({ categoryId: req.params.categoryId });
    
    res.json({
      books,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Obtenir les livres par type
 * @route   GET /api/books/type/:type
 * @access  Public
 */
const getBooksByType = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
    
    const books = await Book.find({ type: req.params.type })
      .populate('categoryId', 'name icon color')
      .populate('publisherId', 'name logo')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await Book.countDocuments({ type: req.params.type });
    
    res.json({
      books,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Ajouter un avis sur un livre
 * @route   POST /api/books/:id/reviews
 * @access  Private/Reader
 */
const addBookReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({ message: 'Livre non trouvé' });
    }
    
    // Vérifier si l'utilisateur a déjà laissé un avis
    const alreadyReviewed = book.reviews.find(
      review => review.userId.toString() === req.user._id.toString()
    );
    
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Vous avez déjà laissé un avis sur ce livre' });
    }
    
    // Ajouter l'avis
    const review = {
      userId: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
      date: Date.now()
    };
    
    book.reviews.push(review);
    
    // Calculer la nouvelle note moyenne
    book.rating = book.reviews.reduce((acc, review) => acc + review.rating, 0) / book.reviews.length;
    
    await book.save();
    
    res.status(201).json({ message: 'Avis ajouté avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getBooksByPublisher,
  getBooksByCategory,
  getBooksByType,
  addBookReview
};
