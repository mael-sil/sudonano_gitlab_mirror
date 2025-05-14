import { io, Socket } from 'socket.io-client'
import { useSalonStore } from '@/stores/salonStore'
import { createPinia, setActivePinia } from 'pinia'
import type { Player } from '@/models/player'
import type { useGameStore } from '@/stores/gameStore'

let socket: Socket | null = null

let gameStoreGlobal : ReturnType<typeof useGameStore> | null = null
let salonStoreGlobal: ReturnType<typeof useSalonStore> | null = null

export function connectSocket(salonStore: ReturnType<typeof useSalonStore>, gameStore:  ReturnType<typeof useGameStore>): Socket {
  salonStoreGlobal = salonStore
  gameStoreGlobal = gameStore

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
      joinRoom(roomID, username, salonStore, gameStore)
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

    socket.on('launch-game', () => {
      console.log('launch game')
      salonStore.setGameLaunchState(true)
      salonStore.initProgression()
    })

    socket.on('attaque', (data) => {
       console.log(`attaque reçue de : ${data.pseudo} `);
       gameStoreGlobal?.triggerDeleteRandomUserNumber();

    })

    socket.on('room-deleted', () => {
      salonStore.reset()
    })
  }

  socket.connect()

  return socket
}

export function createRoomAndJoin(pseudo: string, salonStore: ReturnType<typeof useSalonStore>, gameStore:  ReturnType<typeof useGameStore>) {
  socket = connectSocket(salonStore, gameStore)

  socket.emit('create-room')

  salonStore.setIsCreateur(true)
}

export function joinRoom(
  roomID: number,
  pseudo: string,
  salonStore: ReturnType<typeof useSalonStore>,
  gameStore:  ReturnType<typeof useGameStore>
) {
  if (!socket) {
    socket = connectSocket(salonStore, gameStore)
  }

  console.log('join-room')

  socket.emit('join-room', roomID, pseudo)

  salonStore.setCodeSalon(roomID)
  console.log("Code salon après attribution:", salonStore.codeSalon);

  salonStore.setPseudoLocal(pseudo)
}

export function launchGame(salonStore: ReturnType<typeof useSalonStore>) {
  salonStore.setGameLaunchState(true)
  socket?.emit('launch-game', salonStore.codeSalon)

}

export function attaque(salonStore: ReturnType<typeof useSalonStore>) {

  if (!salonStore.codeSalon) {
  console.error("🚨 ERREUR: salonStore.codeSalon est undefined ou null !");
  return;
}

  socket?.emit('attaque', salonStore.codeSalon, {
    pseudo: salonStore.pseudoLocal,
    sourceId: socket?.id
  });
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
