
const Publisher = require('../models/Publisher');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

/**
 * @desc    Obtenir tous les éditeurs
 * @route   GET /api/publishers
 * @access  Public
 */
const getPublishers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    const filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    
    const skip = (page - 1) * limit;
    
    const publishers = await Publisher.find(filter)
      .skip(skip)
      .limit(Number(limit))
      .sort({ name: 1 });
    
    const total = await Publisher.countDocuments(filter);
    
    res.json({
      publishers,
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
 * @desc    Obtenir un éditeur par ID
 * @route   GET /api/publishers/:id
 * @access  Public
 */
const getPublisherById = async (req, res) => {
  try {
    const publisher = await Publisher.findById(req.params.id);
    
    if (publisher) {
      res.json(publisher);
    } else {
      res.status(404).json({ message: 'Éditeur non trouvé' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Créer un nouvel éditeur
 * @route   POST /api/publishers
 * @access  Private/Admin/Publisher
 */
const createPublisher = async (req, res) => {
  try {
    const { name, description, founded, location, website, contactEmail } = req.body;
    
    // Vérifier si l'éditeur existe déjà
    const publisherExists = await Publisher.findOne({ name });
    
    if (publisherExists) {
      return res.status(400).json({ message: 'Cet éditeur existe déjà' });
    }
    
    // Vérifier si le logo a été uploadé
    if (!req.file) {
      return res.status(400).json({ message: 'Le logo est requis' });
    }
    
    // Upload du logo vers Cloudinary
    let logoResult;
    
    try {
      logoResult = await cloudinary.uploader.upload(req.file.path, {
        folder: 'bookly/publishers'
      });
      
      // Supprimer le fichier temporaire
      fs.unlinkSync(req.file.path);
    } catch (error) {
      console.error('Erreur Cloudinary:', error);
      return res.status(500).json({ message: 'Erreur lors de l\'upload du logo' });
    }
    
    // Créer l'éditeur
    const publisher = await Publisher.create({
      name,
      description,
      logo: logoResult.secure_url,
      founded,
      location,
      userId: req.user._id,
      website,
      contactEmail
    });
    
    res.status(201).json(publisher);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Mettre à jour un éditeur
 * @route   PUT /api/publishers/:id
 * @access  Private/Admin/Publisher
 */
const updatePublisher = async (req, res) => {
  try {
    const publisher = await Publisher.findById(req.params.id);
    
    if (!publisher) {
      return res.status(404).json({ message: 'Éditeur non trouvé' });
    }
    
    // Vérifier les permissions
    if (
      req.user.role === 'publisher' &&
      String(req.user._id) !== String(publisher.userId)
    ) {
      return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à modifier cet éditeur' });
    }
    
    // Mise à jour des champs textuels
    publisher.name = req.body.name || publisher.name;
    publisher.description = req.body.description || publisher.description;
    publisher.founded = req.body.founded || publisher.founded;
    publisher.location = req.body.location || publisher.location;
    publisher.website = req.body.website || publisher.website;
    publisher.contactEmail = req.body.contactEmail || publisher.contactEmail;
    
    // Gestion de l'upload du logo
    if (req.file) {
      const logoResult = await cloudinary.uploader.upload(req.file.path, {
        folder: 'bookly/publishers'
      });
      
      publisher.logo = logoResult.secure_url;
      fs.unlinkSync(req.file.path);
    }
    
    const updatedPublisher = await publisher.save();
    
    res.json(updatedPublisher);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Supprimer un éditeur
 * @route   DELETE /api/publishers/:id
 * @access  Private/Admin/Publisher
 */
const deletePublisher = async (req, res) => {
  try {
    const publisher = await Publisher.findById(req.params.id);
    
    if (!publisher) {
      return res.status(404).json({ message: 'Éditeur non trouvé' });
    }
    
    // Vérifier les permissions
    if (
      req.user.role === 'publisher' &&
      String(req.user._id) !== String(publisher.userId)
    ) {
      return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à supprimer cet éditeur' });
    }
    
    await publisher.deleteOne();
    
    res.json({ message: 'Éditeur supprimé avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Obtenir les éditeurs de l'utilisateur connecté
 * @route   GET /api/publishers/user/me
 * @access  Private/Publisher
 */
const getPublishersByUser = async (req, res) => {
  try {
    const publishers = await Publisher.find({ userId: req.user._id });
    res.json(publishers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = {
  getPublishers,
  getPublisherById,
  createPublisher,
  updatePublisher,
  deletePublisher,
  getPublishersByUser
};
