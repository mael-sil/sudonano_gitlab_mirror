
const axios = require('axios');


exports.requeteApi = async (req, res) => {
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
};
