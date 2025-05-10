import type { Player } from "@/models/player";
import { defineStore } from "pinia";


export const useSalonStore = defineStore('salon', {
  state: () => ({
    joueurs: [] as Player[],
    codeSalon: -1 as number,
    pseudoLocal: '' as string,
    gameLaunchState: false as boolean,
  }),
  actions: {
    setJoueurs(pseudos: Player[]) {
      this.joueurs = pseudos;
    },
    setCodeSalon(code: number) {
      this.codeSalon = code;
    },
    setPseudoLocal(pseudo: string) {
      this.pseudoLocal = pseudo;
    },
    setGameLaunchState(value: boolean) {
      this.gameLaunchState = value;
    },
    initProgression(){
      this.joueurs.forEach((elt) =>
      {
        elt.progression=0;
      })
    },
    reset() {
      this.codeSalon = -1
      this.joueurs = []
    }
  },
});
