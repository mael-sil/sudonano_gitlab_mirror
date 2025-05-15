import { io, Socket } from 'socket.io-client'
import type { Player } from '@/models/player'

let socket: Socket | null = null

import { useSalonStore } from '@/stores/salonStore'
import { useGameStore, type SudokuResponse } from '@/stores/gameStore'
import { useScoreService } from './score'


export function saveState(){
  const salonStore = useSalonStore()
  const gameStore = useGameStore()


  const savedSalonState = { ...salonStore.$state };
  const savedGameState = { ...gameStore.$state };

  console.log("save",savedSalonState);
  console.log("save",savedGameState)

  socket?.emit('save',savedSalonState,savedGameState);
}

export function connectSocket(): Socket {
  const salonStore = useSalonStore()
  const gameStore = useGameStore()

  if (!socket) {
    console.log('Connecting with username:', salonStore.pseudoLocal)

    socket = io('https://localhost:3000', {
      secure: true,
      rejectUnauthorized: false, // pour dev si cert auto-signé
      auth: {
        username: salonStore.pseudoLocal,
      },
    })

    socket.on('connect', () => {
      console.log('Socket connecté')
      askSavedState()
    })

    socket.on("reset-save",() =>{
      console.log('reset-save')
      salonStore.reset()
      gameStore.reset()
    })

    socket.on('disconnect', () => {
      console.log('Socket déconnecté')
    })

    socket.on('player-joined', (playerId: string) => {
      console.log(`Un nouveau joueur a rejoint : ${playerId}`)
      saveState()
    })

    socket.on('room-created', (roomID: number) => {
      console.log(`Room crée : ${roomID}`)
      joinRoom(roomID)
      saveState()
    })

    socket.on('room-players', (pseudos) => {
      //console.log("players"+pseudos)

      const player: Player[] = []

      pseudos.forEach((elt: { nom: string; score: number }, index: number) => {
        player.push({ id: index, name: elt.nom, iconPath: '/test.png', progression: elt.score })
      })

      salonStore.setJoueurs(player)

      //console.log(salonStore.joueurs)
      saveState()
    })

     socket.on('launch-game', (gameData: SudokuResponse) => {
      console.log('Client: Event "launch-game" received. Payload (gameData):', gameData);
      const gameStoreInstance = useGameStore();
      const salonStoreInstance = useSalonStore();

      gameStoreInstance.initializeMultiplayerPuzzle(gameData);

      const pseudo = localStorage.getItem('username')
      const scoreService = useScoreService()

      const addMultiplayerGame = async () => {
        const success = await scoreService.postMultiplayerGame(pseudo ?? '')
        if (success) {
          console.log('Score envoyé !')
        } else {
          console.log("Échec de l'envoi.")
        }
      }

      addMultiplayerGame()

      salonStoreInstance.setGameLaunchState(true);
      salonStoreInstance.initProgression();
      saveState()

    })

    socket.on('attaque', ({typeAttaque}) => {

        switch (typeAttaque) {
      case "suppression":
        gameStore.triggerDeleteRandomUserNumber();

        break;
      case "brouillage":
         gameStore.triggerBlur();

        break;
      case "blocage":
      gameStore.isGameLocked = true;
        setTimeout(() => {
      gameStore.isGameLocked = false;},
      5000
       );
        break;
      default:
        console.log("Type d’attaque inconnu :", typeAttaque);
    }
    })
    /*
    socket.on('attaque', ({targetId, typeAttaque}) => {


       if(targetId === salonStore.pseudoLocal){

        switch (typeAttaque) {
      case "suppression":
        gameStore.triggerDeleteRandomUserNumber();
        break;
      case "brouillage":
         gameStore.triggerBlur();
        break;
      case "blocage":
      gameStore.isGameLocked = true;
        setTimeout(() => {
      gameStore.isGameLocked = false;},
      5000
       );
        break;
      default:
        console.log("Type d’attaque inconnu :", typeAttaque);
    }
       } else {
        console.log("Je joueur visé n'existe pas");
       }
    })
*/

    socket.on('requestGridVision', ({ requesterSocketId, requesterUsername }
      : { requesterSocketId: string, requesterUsername: string }) => {
      console.log(`User ${requesterUsername} wants to see my grid. Sending it.`);

        socket?.emit('sendGridVision', {
          requesterSocketId: requesterSocketId,
          grid: gameStore.currentBoard,
          username: salonStore.pseudoLocal
        });
    });

    socket.on('displayGrid', ({ username, grid }
      : { username: string, grid: number[][] }) => {
      console.log(`Received ${username}'s grid for vision bonus.`);
      if (grid) {
        gameStore.displayOpponentGridForVision(username, grid);
      } else {
        console.warn("Received null grid for vision bonus, not displaying.");
      }
    });

    socket.on('room-deleted', () => {
      salonStore.reset()
      saveState()
    })

    socket.on('creator-deleted-room', () => {
      salonStore.reset()
      alert("le createur du salon a supprimé la room")
      socket?.emit("leave-room-deleted")
      saveState()
    })


    socket.on('saved-state',(savedSalonState,savedGameState)=>{
      console.log(savedSalonState)
      console.log(savedGameState)

      salonStore.$patch(savedSalonState)
      gameStore.$patch(savedGameState)
    })

    socket.on('end-game', (username) => {
      console.log('end-game')
      localStorage.setItem('winner_username',username)
      gameStore.setIsGameCompleted(true)
      console.log(username,' won')
      saveState()
    })


    socket.connect()
  }



  return socket
}

export function createRoomAndJoin() {
  const salonStore = useSalonStore()

  socket = connectSocket()

  socket.emit('create-room')

  salonStore.setIsCreateur(true)
}

export function joinRoom(
  roomID: number
) {
  const salonStore = useSalonStore()

  if (!socket) {
    socket = connectSocket()
  }

  console.log('join-room')

  socket.emit('join-room', roomID, salonStore.pseudoLocal)

  salonStore.setCodeSalon(roomID)

  saveState()
}

export function launchGame() {
  const salonStore = useSalonStore()

  console.log('Demande de lancement de jeu pour le salon:', salonStore.codeSalon)

  socket?.emit('launch-game', salonStore.codeSalon)

  saveState()

}

export function attaque(type : string) {
  console.log(type);
  console.log('attaque')

  socket?.emit('attaque', {type});
}
export function bonus(type : string) {
  console.log(type);
  console.log('bonus')

  socket?.emit('bonus', {type});
}


export function leaveRoom() {
  const salonStore = useSalonStore()

  console.log('leave room')
  socket?.emit('leave-room', salonStore.codeSalon, salonStore.pseudoLocal)

  salonStore.reset()
  saveState()
}

export function deleteRoom() {
  const salonStore = useSalonStore()

  console.log('delete-room')
  socket?.emit('delete-room', salonStore.codeSalon)

  salonStore.reset()
  saveState()
}

export function updateScore(score: number) {
  const salonStore = useSalonStore()

  console.log('update-score')
  socket?.emit('update-score', salonStore.codeSalon, score)

  saveState()
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export function winGame() {
  console.log('win-game')
  socket?.emit('win-game')

  const pseudo = localStorage.getItem('username')
  const scoreService = useScoreService()

  const addMultiplayerWin = async () => {
    const success = await scoreService.postMultiplayerWin(pseudo ?? '')
    if (success) {
      console.log('Score envoyé !')
    } else {
      console.log("Échec de l'envoi.")
    }
  }

  addMultiplayerWin()

  saveState()
}


export function askAvailableRoom(): Promise<Array<number>> {
  return new Promise((resolve) => {
    if(!socket){
      connectSocket()
    }
    console.log('available-room')
    socket?.emit('available-room')

    socket?.once('available-room',(room)=>{
      console.log("room",room)
      resolve(room)
      saveState()
    })
  });
}

export function askSavedState() {
  if(!socket){
    connectSocket()
  }
  console.log('ask-save')
  socket?.emit('ask-save')
}

export function getSocket(): Socket | null {
  return socket
}
