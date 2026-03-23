const Article = require('../models/articleModel');

// CREATE
exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ ALL + FILTER
exports.getArticles = async (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;

    let filter = {};

    if (categorie) filter.categorie = categorie;
    if (auteur) filter.auteur = auteur;
    if (date) filter.date = new Date(date);

    const articles = await Article.find(filter);
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ ONE
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ message: 'Article non trouvé' });

    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!article)
      return res.status(404).json({ message: 'Article non trouvé' });

    res.status(200).json(article);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);

    if (!article)
      return res.status(404).json({ message: 'Article non trouvé' });

    res.status(200).json({ message: 'Article supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SEARCH
exports.searchArticles = async (req, res) => {
  try {
    const query = req.query.query;

    const articles = await Article.find({
      $or: [
        { titre: { $regex: query, $options: 'i' } },
        { contenu: { $regex: query, $options: 'i' } },
      ],
    });

    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
