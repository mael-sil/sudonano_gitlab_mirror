import type { Player } from "@/models/player";
import { defineStore } from "pinia";

const avatarId = getRandomIntInclusive(1,8);
export const useSalonStore = defineStore('salon', {
  state: () => ({
    joueurs: [] as Player[],
    codeSalon: -1 as number,
    pseudoLocal: '' as string,
    isCreateur: false as boolean,
    gameLaunchState: false as boolean,
    nb: avatarId,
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
      this.nb = getRandomIntInclusive(1, 8);
    }
  },
});
function getRandomIntInclusive(min: number, max: number) {
      const minCeiled = Math.ceil(min);
      const maxFloored = Math.floor(max);
      return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
    }
