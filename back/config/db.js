const mysql = require('mysql2');
const logger = require('./logger');

// Configuration de la connexion avec gestion de reconnexion
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'nodelogin',
    // Configuration pour éviter la fermeture de connexion
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true,
    // Garder la connexion active
    keepAliveInitialDelay: 0,
    enableKeepAlive: true,
    // Gestion des erreurs de connexion
    reconnectDelay: 2000,
    reconnectDelayGroup: 'consecutive',
    maxReconnects: 10
};

// Créer un pool de connexions au lieu d'une connexion unique
const pool = mysql.createPool(dbConfig);

// Gestion des événements de connexion
pool.on('connection', (connection) => {
    logger.info('[DB] New connection established as id ' + connection.threadId);
});

pool.on('acquire', (connection) => {
    logger.debug('[DB] Connection %d acquired', connection.threadId);
});

pool.on('release', (connection) => {
    logger.debug('[DB] Connection %d released', connection.threadId);
});

pool.on('error', (err) => {
    logger.error('[DB] Pool error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        logger.warn('[DB] Connection lost, attempting to reconnect...');
    }
});

// Test de connexion initial
pool.getConnection((err, connection) => {
    if (err) {
        logger.error('[DB] Error connecting to MySQL Database:', err);
        throw err;
    }
    logger.info('[DB] Connected to MySQL Database!');
    connection.release();
});

module.exports = pool;