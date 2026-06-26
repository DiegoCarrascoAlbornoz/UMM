// ============================================================
// routes/adminRoutes.js — Rutas protegidas (CRUD)
// Todas pasan por requireAuth antes de ejecutarse.
// ============================================================

const express = require('express');
const router = express.Router();
const { requireAuth } = require('../controllers/authController');
const game = require('../controllers/gameController');

// Pequeno parser para soportar <input name="_method" value="PUT|DELETE">
// sin necesidad de instalar method-override.
router.use((req, res, next) => {
  if (req.query._method) {
    req.method = req.query._method.toUpperCase();
  }
  next();
});

router.use(requireAuth); 


router.get('/', game.list);


router.get('/games/new', game.createForm);
router.post('/games', game.create);
router.get('/games/:id/edit', game.editForm);
router.put('/games/:id', game.update);
router.delete('/games/:id', game.remove);

module.exports = router;
