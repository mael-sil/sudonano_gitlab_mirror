const express = require('express');

const router = express.Router();

const scoreController = require('../controllers/scoreController');


router.post('/add-solo-game', scoreController.addSoloGame);
router.post('/add-solo-victory', scoreController.addSoloVictory);
router.post('/add-multiplayer-game', scoreController.addMultiplayerGame);
router.post('/add-vultiplayer-victory', scoreController.addMultiplayerVictory);

router.get('/get-score', scoreController.getScore);



module.exports = router;