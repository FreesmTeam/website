import { defineStore } from "pinia";
import { MobileSwipesKey } from "@/constants/application.ts";

export const useMobileSwipes = defineStore("mobile-swipes", {
  "state": () => ({
    "enabled": false,
  }),
  "actions": {
    "toggle"() {
      localStorage.setItem(MobileSwipesKey, JSON.stringify(!this.enabled));
      this.enabled = !this.enabled;
    },
  },
});