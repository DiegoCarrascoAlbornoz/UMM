
const Game = require('../models/Game');

exports.home = async (req, res) => {
  const games = await Game.getAll();
  res.render('index', { title: 'Mario World - Universo de videojuegos', games });
};
