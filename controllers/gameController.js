

const Game = require('../models/Game');

exports.list = async (req, res) => {
  const games = await Game.getAll();
  res.render('admin/list', { title: 'Panel - Juegos', games });
};

exports.createForm = (req, res) => {
  res.render('admin/form', {
    title: 'Nuevo juego',
    game: { title: '', platform: '', year: '', genre: '', description: '', image_url: '' },
    action: '/admin/games',
    isEdit: false
  });
};

exports.create = async (req, res) => {
  try {
    await Game.create(req.body);
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al crear el juego');
  }
};

exports.editForm = async (req, res) => {
  const game = await Game.getById(req.params.id);
  if (!game) return res.redirect('/admin');
  res.render('admin/form', {
    title: 'Editar juego',
    game,
    action: `/admin/games/${game.id}?_method=PUT`,
    isEdit: true
  });
};

exports.update = async (req, res) => {
  try {
    await Game.update(req.params.id, req.body);
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al actualizar');
  }
};

exports.remove = async (req, res) => {
  try {
    await Game.delete(req.params.id);
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al eliminar');
  }
};
