
const News = require('../models/News');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

/**
 * @desc    Obtenir toutes les actualités
 * @route   GET /api/news
 * @access  Public
 */
const getNews = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, tag } = req.query;
    
    const filter = { isPublished: true };
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (tag) {
      filter.tags = { $in: [tag] };
    }
    
    const skip = (page - 1) * limit;
    
    const news = await News.find(filter)
      .populate('author', 'name avatar')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await News.countDocuments(filter);
    
    res.json({
      news,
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
 * @desc    Obtenir une actualité par ID
 * @route   GET /api/news/:id
 * @access  Public
 */
const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id).populate('author', 'name avatar');
    
    if (news) {
      // Incrémenter les vues
      news.views += 1;
      await news.save();
      
      res.json(news);
    } else {
      res.status(404).json({ message: 'Actualité non trouvée' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Créer une nouvelle actualité
 * @route   POST /api/news
 * @access  Private/Admin/Publisher
 */
const createNews = async (req, res) => {
  try {
    const { title, content, tags, summary, isPublished = true } = req.body;
    
    // Vérifier si l'image a été uploadée
    if (!req.file) {
      return res.status(400).json({ message: 'L\'image est requise' });
    }
    
    // Upload de l'image vers Cloudinary
    let imageResult;
    
    try {
      imageResult = await cloudinary.uploader.upload(req.file.path, {
        folder: 'bookly/news'
      });
      
      // Supprimer le fichier temporaire
      fs.unlinkSync(req.file.path);
    } catch (error) {
      console.error('Erreur Cloudinary:', error);
      return res.status(500).json({ message: 'Erreur lors de l\'upload de l\'image' });
    }
    
    // Créer l'actualité
    const news = await News.create({
      title,
      content,
      image: imageResult.secure_url,
      imagePublicId: imageResult.public_id,
      author: req.user._id,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      summary,
      isPublished: isPublished === 'true' || isPublished === true
    });
    
    res.status(201).json(news);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Mettre à jour une actualité
 * @route   PUT /api/news/:id
 * @access  Private/Admin/Publisher
 */
const updateNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ message: 'Actualité non trouvée' });
    }
    
    // Vérifier les permissions
    if (
      req.user.role === 'publisher' &&
      String(req.user._id) !== String(news.author)
    ) {
      return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à modifier cette actualité' });
    }
    
    // Mise à jour des champs textuels
    news.title = req.body.title || news.title;
    news.content = req.body.content || news.content;
    news.summary = req.body.summary || news.summary;
    
    if (req.body.tags) {
      news.tags = req.body.tags.split(',').map(tag => tag.trim());
    }
    
    if (req.body.isPublished !== undefined) {
      news.isPublished = req.body.isPublished === 'true' || req.body.isPublished === true;
    }
    
    // Si une nouvelle image est uploadée
    if (req.file) {
      try {
        // Si l'actualité a déjà une image, la supprimer de Cloudinary
        if (news.imagePublicId) {
          await cloudinary.uploader.destroy(news.imagePublicId);
        }
        
        // Upload de la nouvelle image
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: 'bookly/news'
        });
        
        news.image = result.secure_url;
        news.imagePublicId = result.public_id;
        
        // Supprimer le fichier temporaire
        fs.unlinkSync(req.file.path);
      } catch (error) {
        console.error('Erreur Cloudinary:', error);
        return res.status(500).json({ message: 'Erreur lors de l\'upload de l\'image' });
      }
    }
    
    const updatedNews = await news.save();
    
    res.json(updatedNews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Supprimer une actualité
 * @route   DELETE /api/news/:id
 * @access  Private/Admin/Publisher
 */
const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({ message: 'Actualité non trouvée' });
    }
    
    // Vérifier les permissions
    if (
      req.user.role === 'publisher' &&
      String(req.user._id) !== String(news.author)
    ) {
      return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à supprimer cette actualité' });
    }
    
    // Si l'actualité a une image, la supprimer de Cloudinary
    if (news.imagePublicId) {
      try {
        await cloudinary.uploader.destroy(news.imagePublicId);
      } catch (error) {
        console.error('Erreur lors de la suppression de l\'image:', error);
        // Continuer sans bloquer la suppression de l'actualité
      }
    }
    
    await news.deleteOne();
    
    res.json({ message: 'Actualité supprimée avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

/**
 * @desc    Obtenir les actualités par tag
 * @route   GET /api/news/tags/:tag
 * @access  Public
 */
const getNewsByTag = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const tag = req.params.tag;
    
    const skip = (page - 1) * limit;
    
    const news = await News.find({ 
      tags: { $in: [tag] },
      isPublished: true 
    })
      .populate('author', 'name avatar')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    
    const total = await News.countDocuments({ 
      tags: { $in: [tag] },
      isPublished: true 
    });
    
    res.json({
      news,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = {
  getNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getNewsByTag
};
