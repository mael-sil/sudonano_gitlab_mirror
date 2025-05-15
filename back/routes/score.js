const express = require('express');

const router = express.Router();

const scoreController = require('../controllers/scoreController');


router.post('/add-solo-game', scoreController.addSoloGame);

router.get('/get-score', scoreController.getScore);



module.exports = router;