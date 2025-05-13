import { io, Socket } from 'socket.io-client'
import { useSalonStore } from '@/stores/salonStore'
import { createPinia, setActivePinia } from 'pinia'
import type { Player } from '@/models/player'
import { useGameStore, type SudokuResponse } from '@/stores/gameStore'

let socket: Socket | null = null

let salonStoreGlobal: ReturnType<typeof useSalonStore> | null = null

export function connectSocket(salonStore: ReturnType<typeof useSalonStore>): Socket {
  salonStoreGlobal = salonStore
  if (!socket) {
    const username = localStorage.getItem('username')
    console.log('Connecting with username:', username)

    socket = io('https://localhost:3000', {
      secure: true,
      rejectUnauthorized: false, // pour dev si cert auto-signé
      auth: {
        username: username,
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
      joinRoom(roomID, username, salonStore)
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

    socket.on('room-deleted', () => {
      salonStore.reset()
    })
  }

  socket.connect()

  return socket
}

export function createRoomAndJoin(pseudo: string, salonStore: ReturnType<typeof useSalonStore>) {
  socket = connectSocket(salonStore)

  socket.emit('create-room')

  salonStore.setIsCreateur(true)
}

export function joinRoom(
  roomID: number,
  pseudo: string,
  salonStore: ReturnType<typeof useSalonStore>,
) {
  if (!socket) {
    socket = connectSocket(salonStore)
  }

  console.log('join-room')

  socket.emit('join-room', roomID, pseudo)

  salonStore.setCodeSalon(roomID)

  salonStore.setPseudoLocal(pseudo)
}

export function launchGame(salonStore: ReturnType<typeof useSalonStore>) {
  console.log('Demande de lancement de jeu pour le salon:', salonStore.codeSalon)

  socket?.emit('launch-game', salonStore.codeSalon)
}

export function leaveRoom(salonStore: ReturnType<typeof useSalonStore>) {
  console.log('leave room')
  socket?.emit('leave-room', salonStore.codeSalon, salonStore.pseudoLocal)
}

export function deleteRoom(salonStore: ReturnType<typeof useSalonStore>) {
  console.log('delete-room')
  socket?.emit('delete-room', salonStore.codeSalon)
}

export function updateScore(score: number) {
  console.log('update-score')
  socket?.emit('update-score', salonStoreGlobal?.codeSalon, score)
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export function getSocket(): Socket | null {
  return socket
}
