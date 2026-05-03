const express = require('express');
const router = express.Router();
const meditationController = require('../controllers/meditationController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', meditationController.obtenerMeditaciones);
router.post('/sesiones', authMiddleware, meditationController.registrarSesion);

module.exports = router;
