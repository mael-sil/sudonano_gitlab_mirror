
const axios = require('axios');
const logger = require('../config/logger');

exports.requeteApi = async (req, res) => {
    logger.info(`[API Controller] Sudoku puzzle request from IP: ${req.ip}`);
    
    try {
        logger.debug('[API Controller] Fetching puzzle from external API: https://youdosudoku.com/api/');
        const response = await axios.get('https://youdosudoku.com/api/');
        
        logger.info(`[API Controller] Puzzle fetched successfully - Status: ${response.status}, Difficulty: ${response.data.difficulty || 'unknown'}`);
        res.json(response.data);
    } catch (error) {
        logger.error('[API Controller] Error fetching puzzle from external API:', error);
        console.error('Erreur lors de la récupération du puzzle:', error);
        res.status(500).json({ 
            error: 'Erreur lors de la récupération du puzzle',
            details: error.message 
        });
    }
};
