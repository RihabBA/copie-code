
const Event = require('../models/Event');
const Publisher = require('../models/Publisher');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

/**
 * @desc    Obtenir tous les événements
 * @route   GET /api/events
 * @access  Public
 */
const getEvents = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search, 
      category, 
      publisher,
      past = false,
      upcoming = true,
      virtual
    } = req.query;
    
    // Construire le filtre
    const filter = {};
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (category) {
      filter.category = category;
    }
    
    if (publisher) {
      filter.publisherId = publisher;
    }
    
    if (virtual !== undefined) {
      filter.virtual = virtual === 'true';
    }
    
    // Filtre par date
    if (upcoming === 'true' && past === 'false') {
      filter.date = { $gte: new Date() };
    } else if (past === 'true' && upcoming === 'false') {
      filter.date = { $lt: new Date() };
    }
    
    const skip = (page - 1) * limit;
    
    // Exécuter la requête
    const events = await Event.find(filter)
      .populate('publisherId', 'name logo')
      .skip(skip)
      .limit(Number(limit))
      .sort({ date: 1 });
    
    const total = await Event.countDocuments(filter);
    
    res.json({
      events,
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
 * @desc    Obtenir un événement par ID
 * @route   GET /api/events/:id
 * @access  Public
 */
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('publisherId', 'name logo description')
      .populate('attendees', 'name avatar');
    
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Événement non trouvé' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Créer un nouvel événement
 * @route   POST /api/events
 * @access  Private/Admin/Publisher
 */
const createEvent = async (req, res) => {
  try {
    const { 
      title, 
      description, 
      date, 
      endDate,
      location, 
      category, 
      publisherId,
      virtual,
      meetingLink,
      maxAttendees
    } = req.body;
    
    // Vérifier si l'éditeur existe
    const publisher = await Publisher.findById(publisherId);
    if (!publisher) {
      return res.status(400).json({ message: 'Éditeur invalide' });
    }
    
    // Si l'utilisateur est un éditeur, vérifier qu'il est le propriétaire de l'éditeur
    if (
      req.user.role === 'publisher' && 
      String(req.user._id) !== String(publisher.userId)
    ) {
      return res.status(403).json({ message: 'Vous ne pouvez pas créer un événement pour cet éditeur' });
    }
    
    // Préparer l'objet événement
    const eventData = {
      title,
      description,
      date,
      endDate: endDate || undefined,
      location,
      category,
      publisherId,
      virtual: virtual === 'true' || virtual === true,
      meetingLink: virtual ? meetingLink : undefined,
      maxAttendees: maxAttendees ? Number(maxAttendees) : undefined
    };
    
    // Si une image est uploadée, la traiter
    if (req.file) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: 'bookly/events'
        });
        
        eventData.image = result.secure_url;
        eventData.imagePublicId = result.public_id;
        
        // Supprimer le fichier temporaire
        fs.unlinkSync(req.file.path);
      } catch (error) {
        console.error('Erreur Cloudinary:', error);
        return res.status(500).json({ message: 'Erreur lors de l\'upload de l\'image' });
      }
    }
    
    // Créer l'événement
    const event = await Event.create(eventData);
    
    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Mettre à jour un événement
 * @route   PUT /api/events/:id
 * @access  Private/Admin/Publisher
 */
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }
    
    // Vérifier les permissions
    const publisher = await Publisher.findById(event.publisherId);
    if (
      req.user.role === 'publisher' && 
      String(req.user._id) !== String(publisher.userId)
    ) {
      return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à modifier cet événement' });
    }
    
    // Mise à jour des champs
    event.title = req.body.title || event.title;
    event.description = req.body.description || event.description;
    event.date = req.body.date || event.date;
    event.endDate = req.body.endDate || event.endDate;
    event.location = req.body.location || event.location;
    event.category = req.body.category || event.category;
    event.virtual = req.body.virtual === 'true' || req.body.virtual === true || event.virtual;
    event.meetingLink = event.virtual ? (req.body.meetingLink || event.meetingLink) : undefined;
    event.maxAttendees = req.body.maxAttendees ? Number(req.body.maxAttendees) : event.maxAttendees;
    
    // Si une nouvelle image est uploadée
    if (req.file) {
      try {
        // Si l'événement a déjà une image, la supprimer de Cloudinary
        if (event.imagePublicId) {
          await cloudinary.uploader.destroy(event.imagePublicId);
        }
        
        // Upload de la nouvelle image
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: 'bookly/events'
        });
        
        event.image = result.secure_url;
        event.imagePublicId = result.public_id;
        
        // Supprimer le fichier temporaire
        fs.unlinkSync(req.file.path);
      } catch (error) {
        console.error('Erreur Cloudinary:', error);
        return res.status(500).json({ message: 'Erreur lors de l\'upload de l\'image' });
      }
    }
    
    // Sauvegarder les modifications
    const updatedEvent = await event.save();
    
    res.json(updatedEvent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Supprimer un événement
 * @route   DELETE /api/events/:id
 * @access  Private/Admin
 */
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }
    
    // Vérifier les permissions si l'utilisateur est un éditeur
    if (req.user.role === 'publisher') {
      const publisher = await Publisher.findById(event.publisherId);
      
      if (String(req.user._id) !== String(publisher.userId)) {
        return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à supprimer cet événement' });
      }
    }
    
    // Si l'événement a une image, la supprimer de Cloudinary
    if (event.imagePublicId) {
      try {
        await cloudinary.uploader.destroy(event.imagePublicId);
      } catch (error) {
        console.error('Erreur lors de la suppression de l\'image:', error);
        // Continuer sans bloquer la suppression de l'événement
      }
    }
    
    await event.deleteOne();
    
    res.json({ message: 'Événement supprimé avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Participer à un événement
 * @route   POST /api/events/:id/attend
 * @access  Private
 */
const attendEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }
    
    // Vérifier si l'événement est dans le futur
    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ message: 'Impossible de participer à un événement passé' });
    }
    
    // Vérifier si l'utilisateur participe déjà
    const isAttending = event.attendees.find(
      attendee => attendee.toString() === req.user._id.toString()
    );
    
    if (isAttending) {
      return res.status(400).json({ message: 'Vous participez déjà à cet événement' });
    }
    
    // Vérifier si le nombre maximum de participants est atteint
    if (event.maxAttendees && event.attendees.length >= event.maxAttendees) {
      return res.status(400).json({ message: 'Le nombre maximum de participants est atteint' });
    }
    
    // Ajouter l'utilisateur aux participants
    event.attendees.push(req.user._id);
    
    await event.save();
    
    res.json({ message: 'Vous participez maintenant à cet événement' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Ne plus participer à un événement
 * @route   POST /api/events/:id/unattend
 * @access  Private
 */
const unattendEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Événement non trouvé' });
    }
    
    // Vérifier si l'événement est dans le futur
    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ message: 'Impossible de se désinscrire d\'un événement passé' });
    }
    
    // Vérifier si l'utilisateur participe
    const isAttending = event.attendees.find(
      attendee => attendee.toString() === req.user._id.toString()
    );
    
    if (!isAttending) {
      return res.status(400).json({ message: 'Vous ne participez pas à cet événement' });
    }
    
    // Retirer l'utilisateur des participants
    event.attendees = event.attendees.filter(
      attendee => attendee.toString() !== req.user._id.toString()
    );
    
    await event.save();
    
    res.json({ message: 'Vous ne participez plus à cet événement' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Obtenir les événements auxquels l'utilisateur participe
 * @route   GET /api/events/user/my-events
 * @access  Private
 */
const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ attendees: req.user._id })
      .populate('publisherId', 'name logo')
      .sort({ date: 1 });
    
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  attendEvent,
  unattendEvent,
  getMyEvents
};
