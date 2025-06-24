
const jwt = require('jsonwebtoken');

/**
 * Génère un token JWT pour l'authentification
 * @param {string} userId - ID de l'utilisateur
 * @param {string} [expiresIn='30d'] - Durée de validité du token
 * @returns {string} Token JWT
 */
const generateToken = (userId, expiresIn = '30d') => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn
  });
};

module.exports = generateToken;
