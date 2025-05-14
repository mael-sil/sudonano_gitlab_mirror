const { Server } = require("socket.io");

const playersBySocket  = new Map();

const rooms = new Map();

const room = new Array();

const https = require('https');

const axios = require('axios');
const { console } = require("inspector");

// Créer un agent HTTPS qui ignore les certificats non autorisés (pour localhost en dev)
const localHttpsAgent = new https.Agent({
  rejectUnauthorized: false 
});

// Configurer Node.js pour accepter les certificats auto-signés (DÉVELOPPEMENT UNIQUEMENT)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';


function setupSocketServer(httpsServer) {
  const io = new Server(httpsServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    const username = socket.handshake.auth.username
    console.log("a user connected:", username);
    console.log(socket.rooms.values);
    playersBySocket.set(socket.id,username);

    
    rooms.forEach((value, key)=>{
      console.log('value',value)
      if(value.some(player => player.nom === username))
      {
        console.log('key',key)
        socket.join(key);
        console.log(username," room:",socket.rooms)
      }
    })
      

    socket.on("create-room", () => {
        console.log(room)
        
        if(room.length===0){
            room.push(1);
            console.log('test');
            console.log(room);
        }else{
            room.push(room[room.length-1]+1);
        }

        console.log(room.length-1)
         
        socket.emit("room-created", room[room.length-1]);
        console.log("room-created", room[room.length-1])

        rooms.set(room[room.length-1],[])

        console.log(rooms)
    });

    socket.on("join-room", (roomId, pseudo) => {
        console.log("join-room",pseudo);
        playersBySocket.set(socket.id,pseudo);
        console.log(playersBySocket);
      if (room.includes(roomId)) {
        socket.join(roomId);
        console.log(`Client ${socket.id} a rejoint la room ${roomId}`);
        io.to(roomId).emit("player-joined", playersBySocket.get(socket.id));

        const players = rooms.get(roomId);

        console.log(players)
        console.log(username," room:",socket.rooms)

        players.push({nom: pseudo, score: null});
        console.log(players)

        rooms.set(roomId, players);
        console.log(rooms)

        io.to(roomId).emit('room-players', players);
      } else {
        socket.emit("error", "La room n'existe pas !");
        console.log(`Erreur : La room ${roomId} n'existe pas.`);
      }
    });

    socket.on("leave-room", (roomId, pseudo) => {
        
        var players = rooms.get(roomId);
        console.log(players)
        players = players.filter((elt) => elt.nom !== pseudo)
        console.log(players)
        rooms.set(roomId, players);
        socket.leave(roomId);

        io.to(roomId).emit('room-players', players);
        console.log('leave')
        console.log(rooms)
    })

    socket.on("delete-room", (roomId) =>{

        io.to(roomId).emit('room-deleted');
        rooms.delete(roomId)
        socket.leave(roomId);
    })

    socket.on("launch-game", async (roomId) => {
      

      let difficulty;
      let rawPuzzle;
      let rawSolution;
      let gameData;

      try {
            const apiUrl = 'https://localhost:3000/api/sudoku';
            console.log(`[Room ${roomId}] Fetching puzzle from API: ${apiUrl}`);

          
            const response = await axios.get(apiUrl, {
                httpsAgent: localHttpsAgent 
            });
            console.log(`[Room ${roomId}] API response status: ${response.status}`);
            
            
            const dataFromApi = response.data;
            
            
            console.log(`[Room ${roomId}] API response data:`, dataFromApi);

            difficulty = dataFromApi.difficulty;
            rawPuzzle = dataFromApi.puzzle;
            rawSolution = dataFromApi.solution;

            gameData = {
                difficulty: difficulty,
                puzzle: rawPuzzle,
                solution: rawSolution
            };
            io.to(roomId).emit("launch-game", gameData);

      let players = rooms.get(roomId)
    if (players) {
      players.forEach(element => {
        element.score=0;
      });
    } else {
       console.warn(`[Room ${roomId}] Liste de joueurs vide `, player);
    }

      rooms.set(roomId,players)
    } catch (error) {
      console.error(`[Room ${roomId}] Erreur: ${error.message}`, error.stack);
    }

    })

    socket.on("attaque", (type) => {
      console.log('attaque')
      console.log(type)
      
    const roomId = Array.from(socket.rooms)[1];
    const players = rooms.get(roomId);

    console.log(players)

    if(players && players.length > 1){
      console.log("test attaque")

      const playersArray = Array.from(players.values()).filter(p => p.nom !== playersBySocket.get(socket.id));
      const randomIndex = Math.floor(Math.random() * playersArray.length);
      const randomPlayer = playersArray[randomIndex];
      console.log(randomPlayer)

      targetId = randomPlayer.nom;
      typeAttaque = type.type;
      
      console.log(targetId)
      console.log(typeAttaque)
      io.to(roomId).emit('attaque', {targetId, typeAttaque});
    }else{
      console.log("Nombre insuffisant de joueurs dans la partie")
    }
    });

    socket.on("update-score", (roomID, score) =>{
      console.log('update-score')
      pseudo = playersBySocket.get(socket.id)

      let players = rooms.get(roomID)

      console.log(players);

      players.forEach(element => {
        if (element.nom===pseudo) {
          element.score=score;
        }
      });

      console.log(players)

      io.to(roomID).emit('room-players', players);
      
    })

    socket.on("win-game", function() {
      console.log(playersBySocket.get(socket.id),'won')
      socket.to(Array.from(socket.rooms)[1]).emit('end-game',playersBySocket.get(socket.id));
    });

    socket.on("disconnect", function () {
        playersBySocket.delete(socket.id)

        console.log("user disconnected : ",username);
    });
  });
}

module.exports = { setupSocketServer };
