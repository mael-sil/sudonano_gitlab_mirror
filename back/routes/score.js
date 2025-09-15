const express = require('express');
const logger = require('../config/logger');

const router = express.Router();

const scoreController = require('../controllers/scoreController');

// Middleware de logging pour les routes de score
router.use((req, res, next) => {
  logger.info(`[Score Route] ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

router.post('/add-solo-game', scoreController.addSoloGame);
router.post('/add-solo-victory', scoreController.addSoloVictory);
router.post('/add-multiplayer-game', scoreController.addMultiplayerGame);
router.post('/add-multiplayer-victory', scoreController.addMultiplayerVictory);

router.get('/get-score', scoreController.getScore);

module.exports = router;