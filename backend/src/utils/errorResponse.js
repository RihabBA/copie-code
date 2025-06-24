
/**
 * Classe personnalisée pour les erreurs API
 * Permet de définir un message et un code d'erreur HTTP
 */
class ErrorResponse extends Error {
  /**
   * @param {string} message - Message d'erreur
   * @param {number} statusCode - Code d'erreur HTTP
   */
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ErrorResponse;
