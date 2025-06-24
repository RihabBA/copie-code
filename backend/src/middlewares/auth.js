
const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware pour protéger les routes
 * Vérifie si le token JWT est valide et récupère l'utilisateur correspondant
 */
const protect = async (req, res, next) => {
  let token;

  // Vérifier si le token existe dans les headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Récupérer le token du header
      token = req.headers.authorization.split(' ')[1];

      // Vérifier le token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Récupérer l'utilisateur à partir du token (sans le mot de passe)
      req.user = await User.findById(decoded.id).select('-password');

      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Non autorisé, token invalide' });
    }
  } else if (!token) {
    res.status(401).json({ message: 'Non autorisé, aucun token' });
  }
};

/**
 * Middleware pour vérifier si l'utilisateur est admin
 */
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Non autorisé en tant qu\'admin' });
  }
};

/**
 * Middleware pour vérifier si l'utilisateur est publisher ou admin
 */
const publisher = (req, res, next) => {
  if (req.user && (req.user.role === 'publisher' || req.user.role === 'admin')) {
    next();
  } else {
    res.status(403).json({ message: 'Non autorisé en tant qu\'éditeur' });
  }
};

/**
 * Middleware pour autoriser différents rôles
 * @param {...string} roles - Les rôles autorisés
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Non autorisé pour ce rôle' });
    }
    next();
  };
};

module.exports = { protect, admin, publisher, authorize };
