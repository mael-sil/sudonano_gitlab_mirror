const { Server } = require("socket.io");

const playersBySocket  = new Map();

const rooms = new Map();

const savedState = new Map();

var room = new Array();

const https = require('https');

const axios = require('axios');


function setupSocketServer(httpsServer) {
  const io = new Server(httpsServer, {
    cors: {
      origin: ["http://localhost:5173", "http://127.0.0.1:5173", "https://sudonano.fr"],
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
      

    socket.on("create-room", (avatarId) => {
      console.log("[Backend create-room] avatarId reçu:", avatarId);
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

    socket.on("join-room", (roomId, pseudo, avatarId) => {

      if(socket.rooms.size>1){
        try{
        const oldRoomId=Array.from(socket.rooms)[1]
        var players = rooms.get(oldRoomId);
        console.log(players)
        players = players.filter((elt) => elt.nom !== pseudo)
        console.log(players)
        rooms.set(oldRoomId, players);
        socket.leave(oldRoomId);

        io.to(oldRoomId).emit('room-players', players);
        console.log('leave')

        if(rooms.get(oldRoomId).length===0){
          io.to(oldRoomId).emit('room-deleted');
          rooms.delete(oldRoomId)
          room = room.filter((elt) => elt!==oldRoomId)
        }
        }catch(error){
          console.error(error);
        }
      }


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

        players.push({nom: pseudo, score: null, avatarId: avatarId || 1});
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
        
        console.log(roomId)
        var players = rooms.get(roomId);
        console.log("players",players)
        players = players.filter((elt) => elt.nom !== pseudo)
        console.log(players)
        rooms.set(roomId, players);
        socket.leave(roomId);

        io.to(roomId).emit('room-players', players);
        console.log('leave')
        console.log("rooms",rooms)
    })

    socket.on("delete-room", (roomId) =>{

        socket.to(roomId).emit('creator-deleted-room');
        rooms.delete(roomId)
        room = room.filter((elt) => elt!==roomId)
        socket.leave(roomId);
        console.log('room', room)
        console.log('rooms', rooms)
    })

    socket.on("leave-room-deleted", () =>{
      socket.leave(Array.from(socket.rooms)[1]);
    })

    socket.on("launch-game", async (roomId) => {
      

      let difficulty;
      let rawPuzzle;
      let rawSolution;
      let gameData;

      try {
            const apiUrl = 'https://youdosudoku.com/api/';
            console.log(`[Room ${roomId}] Fetching puzzle from API: ${apiUrl}`);

          
            const response = await axios.get(apiUrl);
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
          
          let targetSocketInstance = null;

          // Trouver le socket de la cible
          for (const connectedSocket of io.sockets.sockets.values()) {
            const usernameOfConnectedSocket = playersBySocket.get(connectedSocket.id);
            if (usernameOfConnectedSocket === targetId && connectedSocket.rooms.has(roomId)) {
              targetSocketInstance = connectedSocket;
              break; 
            }
          }

          // Envoyer seulement l'attaque, sans déclencher la vision
          if (targetSocketInstance) {
            io.to(targetSocketInstance.id).emit('attaque', {typeAttaque});
          } else {
            console.error(`Attaque: Impossible de trouver le socket actif pour la cible ${targetId} dans la room ${roomId}.`);
          }
        } else {
          console.log("Nombre insuffisant de joueurs dans la partie")
        }
      });

      socket.on("bonus", (type) => {
          console.log('bonus')
          console.log(type)
          
          const roomId = Array.from(socket.rooms)[1];
          const players = rooms.get(roomId);
          const attackerSocketId = socket.id;
          const attackerUsername = playersBySocket.get(attackerSocketId);

          console.log(players)

          if(players && players.length > 1){
            console.log("test bonus vision")

            const playersArray = Array.from(players.values()).filter(p => p.nom !== playersBySocket.get(socket.id));
            const randomIndex = Math.floor(Math.random() * playersArray.length);
            const randomPlayer = playersArray[randomIndex];
            console.log(randomPlayer)

            targetId = randomPlayer.nom;
            typeBonus = type.type;
            
            console.log(targetId)
            console.log(typeBonus)
            
            let targetSocketInstance = null;

            // Trouver le socket de la cible
            for (const connectedSocket of io.sockets.sockets.values()) {
              const usernameOfConnectedSocket = playersBySocket.get(connectedSocket.id);
              if (usernameOfConnectedSocket === targetId && connectedSocket.rooms.has(roomId)) {
                targetSocketInstance = connectedSocket;
                break; 
              }
            }

            // Si le bonus est de type "vision", demander la grille à la cible
            if (typeBonus === "vision" && targetSocketInstance) {
              io.to(targetSocketInstance.id).emit('requestGridVision', {
                requesterSocketId: attackerSocketId,
                requesterUsername: attackerUsername
              });
            } else {
              console.error(`Bonus: Impossible de trouver le socket actif pour la cible ${targetId} dans la room ${roomId}.`);
            }
          } else {
            console.log("Nombre insuffisant de joueurs dans la partie")
          }
        });
        

        socket.on('sendGridVision', ({ requesterSocketId, grid, username, error }) => {
          if (error) {
            console.warn(`Player ${username} could not send grid for vision: ${error}. Informing requester ${requesterSocketId}.`);
            io.to(requesterSocketId).emit('displayGrid', {
                username: username, // Le nom de celui qui n'a pas pu envoyer
                grid: null, // Indique un échec
                message: `Le joueur ${username} n'a pas pu partager sa grille.`
            });
            return;
          }
          
          console.log(`Received grid from ${username} to be sent to requester ${requesterSocketId}`);
          // S'assurer que le demandeur est toujours connecté
          if (io.sockets.sockets.get(requesterSocketId)) {
            io.to(requesterSocketId).emit('displayGrid', {
              username: username, // Le nom du joueur dont on voit la grille
              grid: grid
            });
          } else {
            console.warn(`Requester ${requesterSocketId} for vision bonus is no longer connected.`);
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

    socket.on('available-room',()=>{
      socket.emit('available-room',room);
    })

    socket.on('save',(savedSalonState,savedGameState)=>{
      savedState.set(playersBySocket.get(socket.id),{savedSalonState: savedSalonState, savedGameState: savedGameState})

      //console.log(savedState)
    })

    socket.on('ask-save',()=>{
      const username= playersBySocket.get(socket.id)
      if(savedState.has(username)){
        socket.emit("saved-state",savedState.get(username).savedSalonState,savedState.get(username).savedGameState)
      }else{
        socket.emit("reset-save")
      }
      
    })

    socket.on("disconnect", function () {
        playersBySocket.delete(socket.id)

        console.log("user disconnected : ",username);
    });
  });
}

module.exports = { setupSocketServer };
