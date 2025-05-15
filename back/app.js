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
const apiRouter = require('./routes/api');
const scoreRouter = require('./routes/score');

const sslOptions = {
    key: fs.readFileSync(path.join(__dirname, 'cert', 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert', 'cert.pem')),
};


// Route simple pour tester
app.get('/', (req, res) => {
    res.send('Hello HTTPS World!');
});

app.use('/auth', authRouter);
app.use('/api', apiRouter);
app.use('/score', scoreRouter);

// Créer serveur HTTPS
const httpsServer = https.createServer(sslOptions, app)

setupSocketServer(httpsServer);

httpsServer.listen(3000, () => {
    console.log('HTTPS Server running at https://localhost:3000');
});


