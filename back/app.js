require('dotenv').config();
const express = require('express');
const https = require('https');
const http = require('http');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { setupSocketServer } = require('./socket');
const logger = require("./config/logger");

// Test de connexion à la base de données au démarrage
const db = require('./config/db');
db.getConnection((err, connection) => {
    if (err) {
        logger.error('[App] Database connection failed:', err);
        process.exit(1);
    } else {
        logger.info('[App] Database connection test successful');
        connection.release();
    }
});


const app = express();

app.use((req, res, next) => {
    const origin = req.get('Origin');
    const allowedOrigins = [
        'http://localhost:3000',
        'http://localhost:5173',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:5173',
        'https://sudonano.fr'
    ];
   
    logger.info(`[CORS] Request from origin: ${origin}, method: ${req.method}, path: ${req.path}`);
   
    if (allowedOrigins.includes(origin)) {
        res.header('Access-Control-Allow-Origin', origin);
        logger.debug(`[CORS] Origin ${origin} allowed`);
    } else {
        logger.warn(`[CORS] Origin ${origin} not in allowed list`);
    }
   
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept, Accept-Language, Accept-Encoding'); // 👈 Headers supplémentaires
    res.header('Access-Control-Allow-Credentials', 'true');
   
    if (req.method === 'OPTIONS') {
        logger.debug(`[CORS] OPTIONS request handled for ${req.path}`);
        return res.sendStatus(200);
    }
   
    next();
});

app.use(express.json());
logger.info('[Middleware] JSON parser configured');

const authRouter = require('./routes/auth');
const apiRouter = require('./routes/api');
const scoreRouter = require('./routes/score');
logger.info('[Routes] All route modules loaded');

// Vérifier l'existence des certificats SSL
const keyPath = path.join(__dirname, 'cert', 'key.pem');
const certPath = path.join(__dirname, 'cert', 'cert.pem');
const sslCertificatesExist = fs.existsSync(keyPath) && fs.existsSync(certPath);

logger.info(`[SSL] Checking SSL certificates - Key: ${fs.existsSync(keyPath)}, Cert: ${fs.existsSync(certPath)}`);

let server;
let sslOptions;

if (sslCertificatesExist) {
    try {
        sslOptions = {
            key: fs.readFileSync(keyPath),
            cert: fs.readFileSync(certPath),
        };
        server = https.createServer(sslOptions, app);
        logger.info('[SSL] Certificats SSL trouvés, démarrage en HTTPS');
        console.log('Certificats SSL trouvés, démarrage en HTTPS');
    } catch (error) {
        logger.error('[SSL] Erreur lors de la lecture des certificats SSL, passage en HTTP', error);
        console.log('Erreur lors de la lecture des certificats SSL, passage en HTTP');
        server = http.createServer(app);
    }
} else {
    logger.info('[SSL] Certificats SSL non trouvés, démarrage en HTTP');
    console.log('Certificats SSL non trouvés, démarrage en HTTP');
    server = http.createServer(app);
}

// Configuration de la route de base
const BASE_ROUTE = process.env.BASE_ROUTE || '';
logger.info(`[Config] Base route configured: ${BASE_ROUTE || '/'}`);

// Routes avec la route de base configurable
app.use(`${BASE_ROUTE}/auth`, authRouter);
app.use(`${BASE_ROUTE}/api`, apiRouter);
app.use(`${BASE_ROUTE}/score`, scoreRouter);
logger.info(`[Routes] Routes configured with base: ${BASE_ROUTE}`);

setupSocketServer(server);
logger.info('[Socket] Socket server setup completed');

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    const protocol = sslCertificatesExist ? 'https' : 'http';
    console.log(`${protocol.toUpperCase()} Server running at ${protocol}://localhost:${PORT}`);
    console.log(`Base route: ${BASE_ROUTE || '/'}`);
    logger.info(`[Server] ${protocol.toUpperCase()} Server started on port ${PORT}`);
    logger.info(`[Server] Base route: ${BASE_ROUTE || '/'}`);
    logger.info(`[Server] Environment: ${process.env.NODE_ENV || 'development'}`);
});


