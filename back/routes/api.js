const express = require('express');
const logger = require('../config/logger');

const router = express.Router();

const apiController = require('../controllers/apiController');

// Middleware de logging pour les routes API
router.use((req, res, next) => {
  logger.info(`[API Route] ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

router.get('/sudoku', apiController.requeteApi);
  
module.exports = router;