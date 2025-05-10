import { io, Socket } from 'socket.io-client';
import { useSalonStore } from '@/stores/salonStore';
import { createPinia, setActivePinia } from 'pinia';
import type { Player } from '@/models/player';

let socket: Socket | null = null;

let salonStoreGlobal: ReturnType<typeof useSalonStore> | null = null;

export function connectSocket(salonStore: ReturnType<typeof useSalonStore>): Socket {
  salonStoreGlobal=salonStore
  if (!socket) {
    socket = io('https://localhost:3000', {
      secure: true,
      rejectUnauthorized: false // pour dev si cert auto-signé
    });

    socket.on('connect', () => {
      console.log('Socket connecté');
    });

    socket.on('disconnect', () => {
      console.log('Socket déconnecté');
    });



    socket.on('player-joined', (playerId: string) => {
      console.log(`Un nouveau joueur a rejoint : ${playerId}`);
    });
  }
  return socket;
}

export function createRoomAndJoin(pseudo: string, salonStore: ReturnType<typeof useSalonStore>){
  socket = connectSocket(salonStore);

  socket.emit('create-room');

  socket.on('room-created', (roomID: number) => {
    console.log(`Room crée : ${roomID}`);
    joinRoom(roomID,pseudo, salonStore);
  });
}

export function joinRoom(roomID: number, pseudo: string,  salonStore: ReturnType<typeof useSalonStore>){
  if(!socket){
    socket = connectSocket(salonStore);
  }

  socket.emit('join-room',roomID,pseudo);

  salonStore.setCodeSalon(roomID);

  salonStore.setPseudoLocal(pseudo)

  socket.on('room-players', (pseudos) => {
    console.log("players"+pseudos)

    const player: Player[]=[]

    pseudos.forEach((elt: { nom: string; score: number},index: number)=>
    {
      player.push({id: index, name: elt.nom, iconPath:'/test.png', progression: elt.score})
    }
    )

    salonStore.setJoueurs(player)

    console.log(salonStore.joueurs)
  });

  socket.on("launch-game", () =>
  {
    console.log("launch game")
    salonStore.setGameLaunchState(true);
    salonStore.initProgression();
  })

  socket.on('room-deleted', () =>
  {
    salonStore.reset()
  })
}

export function launchGame(salonStore: ReturnType<typeof useSalonStore>){
  socket?.emit('launch-game',salonStore.codeSalon);
}

export function leaveRoom(salonStore: ReturnType<typeof useSalonStore>){
  console.log('leave room')
  socket?.emit('leave-room',salonStore.codeSalon,salonStore.pseudoLocal);

  salonStore.reset()

}

export function deleteRoom(salonStore: ReturnType<typeof useSalonStore>){
  console.log('delete-room')
  socket?.emit('delete-room',salonStore.codeSalon);

}

export function updateScore(score: number){
  console.log('update-score')
  socket?.emit('update-score',salonStoreGlobal?.codeSalon, score);
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function getSocket(): Socket | null {
  return socket;
}
