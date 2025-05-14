const connection = require('../config/db');



exports.addSoloGame = (userId, callback) => {
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 1, 0, 0, 0)
        ON DUPLICATE KEY UPDATE 
            solo_games = solo_games + 1,
    `;
    connection.query(query, [userId], (err, result) => {
        if (err) {
            return callback(err);
        }
        callback(null, result);
    });
};

exports.addSoloVictory = (userId, callback) => {
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 0, 1, 0, 0)
        ON DUPLICATE KEY UPDATE 
            solo_wins = solo_wins + 1
    `;
    connection.query(query, [userId], (err, result) => {
        if (err) {
            return callback(err);
        }
        callback(null, result);
    });
};

exports.addMultiplayerGame = (userId, callback) => {
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 0, 0, 1, 0)
        ON DUPLICATE KEY UPDATE 
            multiplayer_games = multiplayer_games + 1,
    `;
    connection.query(query, [userId], (err, result) => {
        if (err) {
            return callback(err);
        }
        callback(null, result);
    });
};

exports.addMultiplayerVictory = (userId, callback) => {
    const query = `
        INSERT INTO victories (user_id, solo_games, solo_wins, multiplayer_games, multiplayer_wins)
        VALUES (?, 0, 0, 0, 1)
        ON DUPLICATE KEY UPDATE 
            multiplayer_wins = multiplayer_wins + 1
    `;
    connection.query(query, [userId], (err, result) => {
        if (err) {
            return callback(err);
        }
        callback(null, result);
    });
};

