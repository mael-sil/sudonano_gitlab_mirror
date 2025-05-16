const userModel = require("../models/userModel");
const victoryModel = require("../models/victoryModel")


exports.addSoloGame = (req, res) => {
    const { username } = req.body;

    userModel.getUserId(username, (err, id) =>{
        if(err){
            return res.status(500).json("Error getting user id");
        }

        victoryModel.addSoloGame(id, (err,result) =>{
            if(err){
                return res.status(500).json("Error adding solo game");
            }
            return res.status(200).json("success adding solo game");
        })

    })
}

exports.addSoloVictory = (req, res) => {
    const { username } = req.body;

    userModel.getUserId(username, (err, id) =>{
        if(err){
            return res.status(500).json("Error getting user id");
        }

        victoryModel.addSoloVictory(id, (err,result) =>{
            if(err){
                return res.status(500).json("Error adding solo win");
            }
            return res.status(200).json("success adding solo win");
        })

    })
}

exports.addMultiplayerGame = (req, res) => {
    const { username } = req.body;

    userModel.getUserId(username, (err, id) =>{
        if(err){
            return res.status(500).json("Error getting user id");
        }

        victoryModel.addMultiplayerGame(id, (err,result) =>{
            if(err){
                return res.status(500).json("Error adding multiplayer game");
            }
            return res.status(200).json("success adding multiplayer game");
        })

    })
}

exports.addMultiplayerVictory = (req, res) => {
    const { username } = req.body;

    userModel.getUserId(username, (err, id) =>{
        if(err){
            return res.status(500).json("Error getting user id");
        }

        victoryModel.addMultiplayerVictory(id, (err,result) =>{
            if(err){
                return res.status(500).json("Error adding multiplayer win");
            }
            return res.status(200).json("success adding multiplayer win");
        })

    })
}

exports.getScore = (req, res) => {
    const { username } = req.query;

    userModel.getUserId(username, (err, id) => {
        if (err) {
            return res.status(500).json({ error: 'Erreur lors de la récupération de l\'ID utilisateur.' });
        }

        victoryModel.getScore(id, (err, score) => {
            if (err) {
                return res.status(500).json({ error: 'Erreur lors de la récupération du score.' });
            }

            return res.status(200).json(score);
        });
    });
};