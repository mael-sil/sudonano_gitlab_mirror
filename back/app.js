const express = require('express');
const https = require('https');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { setupSocketServer } = require('./socket');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173', 
    methods: ['GET', 'POST'], 
    allowedHeaders: ['Content-Type', 'Authorization'] 
  }));

app.use(express.json());

const authRouter = require('./routes/auth');

const sslOptions = {
    key: fs.readFileSync(path.join(__dirname, 'cert', 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert', 'cert.pem')),
};


// Route simple pour tester
app.get('/', (req, res) => {
    res.send('Hello HTTPS World!');
});

app.get('/api/sudoku', async (req, res) => {
    try {
        const response = await axios.get('https://youdosudoku.com/api/');
        res.json(response.data);
    } catch (error) {
        console.error('Erreur lors de la récupération du puzzle:', error);
        res.status(500).json({ 
            error: 'Erreur lors de la récupération du puzzle',
            details: error.message 
        });
    }
});

app.use('/auth', authRouter);

// Créer serveur HTTPS
const httpsServer = https.createServer(sslOptions, app)

setupSocketServer(httpsServer);

httpsServer.listen(3000, () => {
    console.log('HTTPS Server running at https://localhost:3000');
});


