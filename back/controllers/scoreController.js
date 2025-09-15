const userModel = require("../models/userModel");
const victoryModel = require("../models/victoryModel");
const logger = require("../config/logger");


exports.addSoloGame = (req, res) => {
    const { username } = req.body;
    logger.info(`[Score Controller] Adding solo game for user: ${username}`);

    userModel.getUserId(username, (err, id) =>{
        if(err){
            logger.error(`[Score Controller] Error getting user ID for ${username}:`, err);
            return res.status(500).json("Error getting user id");
        }

        logger.debug(`[Score Controller] User ID found for ${username}: ${id}`);

        victoryModel.addSoloGame(id, (err,result) =>{
            if(err){
                logger.error(`[Score Controller] Error adding solo game for user ${username} (ID: ${id}):`, err);
                return res.status(500).json("Error adding solo game");
            }
            logger.info(`[Score Controller] Solo game added successfully for user: ${username} (ID: ${id})`);
            return res.status(200).json("success adding solo game");
        })

    })
}

exports.addSoloVictory = (req, res) => {
    const { username } = req.body;
    logger.info(`[Score Controller] Adding solo victory for user: ${username}`);

    userModel.getUserId(username, (err, id) =>{
        if(err){
            logger.error(`[Score Controller] Error getting user ID for ${username}:`, err);
            return res.status(500).json("Error getting user id");
        }

        logger.debug(`[Score Controller] User ID found for ${username}: ${id}`);

        victoryModel.addSoloVictory(id, (err,result) =>{
            if(err){
                logger.error(`[Score Controller] Error adding solo victory for user ${username} (ID: ${id}):`, err);
                return res.status(500).json("Error adding solo win");
            }
            logger.info(`[Score Controller] Solo victory added successfully for user: ${username} (ID: ${id})`);
            return res.status(200).json("success adding solo win");
        })

    })
}

exports.addMultiplayerGame = (req, res) => {
    const { username } = req.body;
    logger.info(`[Score Controller] Adding multiplayer game for user: ${username}`);

    userModel.getUserId(username, (err, id) =>{
        if(err){
            logger.error(`[Score Controller] Error getting user ID for ${username}:`, err);
            return res.status(500).json("Error getting user id");
        }

        logger.debug(`[Score Controller] User ID found for ${username}: ${id}`);

        victoryModel.addMultiplayerGame(id, (err,result) =>{
            if(err){
                logger.error(`[Score Controller] Error adding multiplayer game for user ${username} (ID: ${id}):`, err);
                return res.status(500).json("Error adding multiplayer game");
            }
            logger.info(`[Score Controller] Multiplayer game added successfully for user: ${username} (ID: ${id})`);
            return res.status(200).json("success adding multiplayer game");
        })

    })
}

exports.addMultiplayerVictory = (req, res) => {
    const { username } = req.body;
    logger.info(`[Score Controller] Adding multiplayer victory for user: ${username}`);

    userModel.getUserId(username, (err, id) =>{
        if(err){
            logger.error(`[Score Controller] Error getting user ID for ${username}:`, err);
            return res.status(500).json("Error getting user id");
        }

        logger.debug(`[Score Controller] User ID found for ${username}: ${id}`);

        victoryModel.addMultiplayerVictory(id, (err,result) =>{
            if(err){
                logger.error(`[Score Controller] Error adding multiplayer victory for user ${username} (ID: ${id}):`, err);
                return res.status(500).json("Error adding multiplayer win");
            }
            logger.info(`[Score Controller] Multiplayer victory added successfully for user: ${username} (ID: ${id})`);
            return res.status(200).json("success adding multiplayer win");
        })

    })
}

exports.getScore = (req, res) => {
    const { username } = req.query;
    logger.info(`[Score Controller] Getting score for user: ${username}`);

    userModel.getUserId(username, (err, id) => {
        if (err) {
            logger.error(`[Score Controller] Error getting user ID for ${username}:`, err);
            return res.status(500).json({ error: 'Erreur lors de la récupération de l\'ID utilisateur.' });
        }

        logger.debug(`[Score Controller] User ID found for ${username}: ${id}`);

        victoryModel.getScore(id, (err, score) => {
            if (err) {
                logger.error(`[Score Controller] Error getting score for user ${username} (ID: ${id}):`, err);
                return res.status(500).json({ error: 'Erreur lors de la récupération du score.' });
            }

            logger.info(`[Score Controller] Score retrieved successfully for user: ${username} (ID: ${id}) - Solo: ${score.solo_games}/${score.solo_wins}, Multi: ${score.multiplayer_games}/${score.multiplayer_wins}`);
            return res.status(200).json(score);
        });
    });
};