const { Server } = require("socket.io");

const playersBySocket  = new Map();

const rooms = new Map();

const room = new Array();

function setupSocketServer(httpsServer) {
  const io = new Server(httpsServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("a user connected:", socket.id);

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
        console.log(pseudo);
        playersBySocket.set(socket.id,pseudo);
        console.log(playersBySocket);
      if (room.includes(roomId)) {
        socket.join(roomId);
        console.log(`Client ${socket.id} a rejoint la room ${roomId}`);
        io.to(roomId).emit("player-joined", playersBySocket.get(socket.id));

        const players = rooms.get(roomId);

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
        players = players.filter((elt) => elt !== pseudo)
        rooms.set(roomId, players);
        socket.leave(roomId);

        io.to(roomId).emit('room-players', players);
        console.log('leave')
        console.log(rooms)
    })

    socket.on("delete-room", (roomId) =>{

        io.to(roomId).emit('room-deleted');
        rooms.delete(roomId)
    })

    socket.on("launch-game", (roomId) => {
      socket.to(roomId).emit("launch-game")

      let players = rooms.get(roomId)

      players.forEach(element => {
        element.score=0;
      });

      rooms.set(roomId,players)

    })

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

    socket.on("disconnect", function () {
        playersBySocket.delete(socket.id)

        console.log("user disconnected");
    });
  });
}

module.exports = { setupSocketServer };
