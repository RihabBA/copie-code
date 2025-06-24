
/**
 * Middleware pour gérer les erreurs dans les routes
 * Permet une gestion centralisée des erreurs
 */
const errorHandler = (err, req, res, next) => {
  console.error('Erreur :', err.stack);

  // Erreur Mongoose - Validation échouée
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({
      error: messages.join(', ')
    });
  }

  // Erreur Mongoose - ID invalide
  if (err.name === 'CastError') {
    return res.status(400).json({
      error: `Ressource non trouvée avec l'ID: ${err.value}`
    });
  }

  // Erreur Mongoose - Duplicata (unique constraint)
  if (err.code === 11000) {
    return res.status(400).json({
      error: `Duplicata trouvé: ${Object.keys(err.keyValue).join(', ')} doit être unique`
    });
  }

  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      error: 'Token invalide'
    });
  }

  // Erreur JWT expirée
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      error: 'Token expiré'
    });
  }

  // Erreur Multer pour l'upload de fichiers
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      error: 'Fichier trop volumineux, la taille maximale est de 50MB'
    });
  }

  // Statut d'erreur par défaut
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    error: err.message || 'Erreur serveur'
  });
};

module.exports = errorHandler;
