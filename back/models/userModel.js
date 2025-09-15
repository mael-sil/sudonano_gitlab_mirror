const connection = require('../config/db');
const logger = require('../config/logger');

exports.createUser = (username, hashedPassword, mail, callback) => {
    logger.debug(`[User Model] Creating user: ${username} with email: ${mail}`);
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[User Model] Error getting connection for user creation ${username}:`, err);
            return callback(err);
        }
        
        conn.query('INSERT INTO accounts (username, password, email) VALUES (?, ?, ?)', [username, hashedPassword, mail], (err, result) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[User Model] Error creating user ${username}:`, err);
                return callback(err);
            }
            logger.info(`[User Model] User created successfully: ${username} (ID: ${result.insertId})`);
            callback(null,result);
        });
    });
}

exports.getUserByUsername = (username, callback) => {
    logger.debug(`[User Model] Getting user by username: ${username}`);
    const query = 'SELECT * FROM accounts WHERE username = ?';
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[User Model] Error getting connection for username ${username}:`, err);
            return callback(err);
        }
        
        conn.query(query, [username], (err, results) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[User Model] Error getting user by username ${username}:`, err);
                return callback(err);
            }
            logger.debug(`[User Model] User query result for ${username}: ${results.length > 0 ? 'found' : 'not found'}`);
            callback(null, results[0]);
        });
    });
};


exports.getUserByEmail = (email, callback) => {
    logger.debug(`[User Model] Getting user by email: ${email}`);
    const query = 'SELECT * FROM accounts WHERE email = ?';
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[User Model] Error getting connection for email ${email}:`, err);
            return callback(err);
        }
        
        conn.query(query, [email], (err, results) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[User Model] Error getting user by email ${email}:`, err);
                return callback(err);
            }
            logger.debug(`[User Model] Email query result for ${email}: ${results.length > 0 ? 'found' : 'not found'}`);
            callback(null, results[0]);
        });
    });
};


exports.getUserId = (username, callback) => {
    logger.debug(`[User Model] Getting user ID for username: ${username}`);
    const query = 'SELECT * FROM accounts WHERE username = ?';
    
    connection.getConnection((err, conn) => {
        if (err) {
            logger.error(`[User Model] Error getting connection for username ${username}:`, err);
            return callback(err);
        }
        
        conn.query(query, [username], (err, results) => {
            conn.release(); // Libérer la connexion
            
            if (err) {
                logger.error(`[User Model] Error getting user ID for ${username}:`, err);
                return callback(err);
            }
            const userId = results.length > 0 ? results[0].id : null;
            logger.debug(`[User Model] User ID for ${username}: ${userId || 'not found'}`);
            callback(null, userId);
        });
    });
};