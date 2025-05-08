import type { Player } from "@/models/player";
import { defineStore } from "pinia";


export const useSalonStore = defineStore('salon', {
  state: () => ({
    joueurs: [] as Player[],
    codeSalon: -1 as number,
    pseudoLocal: '' as string,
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
    reset() {
      this.codeSalon = -1
      this.joueurs = []
    }
  },
});
