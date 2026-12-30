import { createContext, useContext } from "react";
import type { EcoState, Profile } from "./ecoStore";

export const storageKey = "ecosync-demo-v1";
export type Reward = { id: number; title: string; cost: number };
type EcoContextValue = {
  state: EcoState;
  saveProfile: (profile: Profile) => void;
  redeem: (reward: Reward) => void;
};
export const EcoContext = createContext<EcoContextValue | null>(null);

export function useEco() {
  const context = useContext(EcoContext);
  if (!context) throw new Error("useEco must be used inside EcoProvider");
  return context;
}
