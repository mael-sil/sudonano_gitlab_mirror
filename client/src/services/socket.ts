import { io, Socket } from 'socket.io-client'
import type { Player } from '@/models/player'

let socket: Socket | null = null


import { useSalonStore } from '@/stores/salonStore'
import { useGameStore, type SudokuResponse } from '@/stores/gameStore'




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
    })

    socket.on('disconnect', () => {
      console.log('Socket déconnecté')
    })

    socket.on('player-joined', (playerId: string) => {
      console.log(`Un nouveau joueur a rejoint : ${playerId}`)
    })

    socket.on('room-created', (roomID: number) => {
      console.log(`Room crée : ${roomID}`)
      joinRoom(roomID)
    })

    socket.on('room-players', (pseudos) => {
      //console.log("players"+pseudos)

      const player: Player[] = []

      pseudos.forEach((elt: { nom: string; score: number }, index: number) => {
        player.push({ id: index, name: elt.nom, iconPath: '/test.png', progression: elt.score })
      })

      salonStore.setJoueurs(player)

      //console.log(salonStore.joueurs)
    })

     socket.on('launch-game', (gameData: SudokuResponse) => {
      console.log('Client: Event "launch-game" received. Payload (gameData):', gameData);
      const gameStoreInstance = useGameStore();
      const salonStoreInstance = useSalonStore();

      gameStoreInstance.initializeMultiplayerPuzzle(gameData);

      salonStoreInstance.setGameLaunchState(true);
      salonStoreInstance.initProgression();

    })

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

    socket.on('room-deleted', () => {
      salonStore.reset()
    })

    socket.on('available-room',(room)=>{
      console.log("room",room)
      localStorage.setItem('available_room',room)
    })

    socket.on('end-game', (username) => {
      console.log('end-game')
      localStorage.setItem('winner_username',username)
      gameStore.setIsGameCompleted(true)
      console.log(username,' won')
    })
  }

  socket.connect()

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
}

export function launchGame() {
  const salonStore = useSalonStore()

  console.log('Demande de lancement de jeu pour le salon:', salonStore.codeSalon)

  socket?.emit('launch-game', salonStore.codeSalon)

}

export function attaque(type : string) {
  console.log(type);
  console.log('attaque')

  socket?.emit('attaque', {type});
}

export function leaveRoom() {
  const salonStore = useSalonStore()

  console.log('leave room')
  socket?.emit('leave-room', salonStore.codeSalon, salonStore.pseudoLocal)
}

export function deleteRoom() {
  const salonStore = useSalonStore()

  console.log('delete-room')
  socket?.emit('delete-room', salonStore.codeSalon)
}

export function updateScore(score: number) {
  const salonStore = useSalonStore()

  console.log('update-score')
  socket?.emit('update-score', salonStore.codeSalon, score)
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
}

export function availableRoom() {
  if(!socket){
    connectSocket()
  }
  console.log('available-room')
  socket?.emit('available-room')
}

export function getSocket(): Socket | null {
  return socket
}
