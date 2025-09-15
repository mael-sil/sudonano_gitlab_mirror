const connection = require('../config/db');
const logger = require('../config/logger');



exports.addSoloGame = (userId, callback) => {
    logger.debug(`[Victory Model] Adding solo game for user ID: ${userId}`);
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 1, 0, 0, 0)
        ON DUPLICATE KEY UPDATE 
            solo_games = solo_games + 1
    `;
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[Victory Model] Error getting connection for solo game user ID ${userId}:`, err);
            return callback(err);
        }
        
        conn.query(query, [userId], (err, result) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[Victory Model] Error adding solo game for user ID ${userId}:`, err);
                return callback(err);
            }
            logger.info(`[Victory Model] Solo game added successfully for user ID: ${userId}`);
            callback(null, result);
        });
    });
};

exports.addSoloVictory = (userId, callback) => {
    logger.debug(`[Victory Model] Adding solo victory for user ID: ${userId}`);
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 0, 1, 0, 0)
        ON DUPLICATE KEY UPDATE 
            solo_wins = solo_wins + 1
    `;
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[Victory Model] Error getting connection for solo victory user ID ${userId}:`, err);
            return callback(err);
        }
        
        conn.query(query, [userId], (err, result) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[Victory Model] Error adding solo victory for user ID ${userId}:`, err);
                return callback(err);
            }
            logger.info(`[Victory Model] Solo victory added successfully for user ID: ${userId}`);
            callback(null, result);
        });
    });
};

exports.addMultiplayerGame = (userId, callback) => {
    logger.debug(`[Victory Model] Adding multiplayer game for user ID: ${userId}`);
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 0, 0, 1, 0)
        ON DUPLICATE KEY UPDATE 
            multiplayer_games = multiplayer_games + 1
    `;
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[Victory Model] Error getting connection for multiplayer game user ID ${userId}:`, err);
            return callback(err);
        }
        
        conn.query(query, [userId], (err, result) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[Victory Model] Error adding multiplayer game for user ID ${userId}:`, err);
                return callback(err);
            }
            logger.info(`[Victory Model] Multiplayer game added successfully for user ID: ${userId}`);
            callback(null, result);
        });
    });
};

exports.addMultiplayerVictory = (userId, callback) => {
    logger.debug(`[Victory Model] Adding multiplayer victory for user ID: ${userId}`);
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 0, 0, 0, 1)
        ON DUPLICATE KEY UPDATE 
            multiplayer_wins = multiplayer_wins + 1
    `;
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[Victory Model] Error getting connection for multiplayer victory user ID ${userId}:`, err);
            return callback(err);
        }
        
        conn.query(query, [userId], (err, result) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[Victory Model] Error adding multiplayer victory for user ID ${userId}:`, err);
                return callback(err);
            }
            logger.info(`[Victory Model] Multiplayer victory added successfully for user ID: ${userId}`);
            callback(null, result);
        });
    });
};

exports.getScore = (userId, callback) => {
    logger.debug(`[Victory Model] Getting score for user ID: ${userId}`);
    const query = `
        SELECT solo_games, solo_wins, multiplayer_games, multiplayer_wins
        FROM victories
        WHERE user_id = ?
    `;
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[Victory Model] Error getting connection for score user ID ${userId}:`, err);
            return callback(err);
        }
        
        conn.query(query, [userId], (err, results) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[Victory Model] Error getting score for user ID ${userId}:`, err);
                return callback(err);
            }
            if (results.length === 0) {
                // Si aucun résultat, on renvoie un score vide par défaut
                logger.debug(`[Victory Model] No score found for user ID ${userId}, returning default values`);
                return callback(null, {
                    solo_games: 0,
                    solo_wins: 0,
                    multiplayer_games: 0,
                    multiplayer_wins: 0
                });
            }
            logger.info(`[Victory Model] Score retrieved for user ID ${userId}: Solo ${results[0].solo_games}/${results[0].solo_wins}, Multi ${results[0].multiplayer_games}/${results[0].multiplayer_wins}`);
            callback(null, results[0]);
        });
    });
};

