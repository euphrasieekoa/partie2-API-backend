const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
    },
    contenu: {
      type: String,
      required: [true, 'Le contenu est obligatoire'],
    },
    auteur: {
      type: String,
      required: [true, "L'auteur est obligatoire"],
    },
    categorie: {
      type: String,
      default: 'Général',
    },
    tags: {
      type: [String],
      default: [],
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);
