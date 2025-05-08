const express = require('express');

const router = express.Router();

const apiController = require('../controllers/apiController');

router.get('/sudoku', apiController.requeteApi);
  
module.exports = router;