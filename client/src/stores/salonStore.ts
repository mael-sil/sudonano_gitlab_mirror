import type { Player } from "@/models/player";
import { defineStore } from "pinia";


export const useSalonStore = defineStore('salon', {
  state: () => ({
    joueurs: [] as Player[],
    codeSalon: -1 as number,
    pseudoLocal: '' as string,
    isCreateur: false as boolean,
    gameLaunchState: false as boolean,
  }),
  persist: true,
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
    setIsCreateur(isCreateur: boolean)
    {
      this.isCreateur=isCreateur;
    },
    reset() {
      console.log("reset")
      this.codeSalon = -1
      this.joueurs = []
      this.isCreateur= false
      this.gameLaunchState=false
    }
  },
});
