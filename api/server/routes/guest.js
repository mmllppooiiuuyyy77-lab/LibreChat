const express = require('express');
const router = express.Router();

// Ruta para acceso de invitados
router.get('/login', (req, res) => {
  res.redirect('/c/new');
});

module.exports = router;