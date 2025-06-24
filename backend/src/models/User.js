
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

/**
 * Définition des rôles utilisateurs disponibles
 */
const UserRoles = {
  READER: 'reader',
  PUBLISHER: 'publisher',
  ADMIN: 'admin'
};

/**
 * Schéma pour les utilisateurs
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est requis']
    },
    email: {
      type: String,
      required: [true, 'L\'email est requis'],
      unique: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez fournir un email valide']
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est requis'],
      minlength: [6, 'Le mot de passe doit faire au moins 6 caractères'],
      select: false // Ne pas inclure par défaut dans les requêtes
    },
    role: {
      type: String,
      enum: Object.values(UserRoles),
      default: UserRoles.READER
    },
    avatar: {
      type: String,
      default: ''
    },
    isEmailVerified: {
      type: Boolean,
      default: false
    },
    verificationToken: String,
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    preferences: {
      favoriteGenres: [{ type: String }],
      preferredFormat: String,
      language: String,
      notifications: {
        type: Boolean,
        default: true
      }
    }
  },
  {
    timestamps: true
  }
);

/**
 * Chiffrement du mot de passe avant sauvegarde
 */
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/**
 * Méthode pour comparer un mot de passe en clair avec le mot de passe hashé
 * @param {string} enteredPassword - Le mot de passe en clair
 * @returns {boolean} true si le mot de passe correspond
 */
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Génère un token pour la réinitialisation du mot de passe
 * @returns {string} token de réinitialisation
 */
userSchema.methods.getResetPasswordToken = function () {
  // Générer le token
  const resetToken = crypto.randomBytes(20).toString('hex');

  // Hasher le token et l'enregistrer dans la BD
  this.resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');

  // Définir la durée d'expiration (10 minutes)
  this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

const User = mongoose.model('User', userSchema);

module.exports = { User, UserRoles };
