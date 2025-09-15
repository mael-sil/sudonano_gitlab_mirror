const express = require('express');
const logger = require('../config/logger');

const router = express.Router();

const authController = require('../controllers/authController');

// Middleware de logging pour les routes d'authentification
router.use((req, res, next) => {
  logger.info(`[Auth Route] ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/verify-token', authController.verifyToken);

module.exports = router;