import { useEffect, useState, type ReactNode } from "react";
import { parseStoredState, redeemReward, type EcoState, type Profile } from "@/lib/ecoStore";
import { EcoContext, storageKey, type Reward } from "@/lib/ecoContext";

export function EcoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<EcoState>(() => {
    try { return parseStoredState(typeof window === "undefined" ? null : window.localStorage.getItem(storageKey)); }
    catch { return parseStoredState(null); }
  });
  useEffect(() => {
    try { if (typeof window !== "undefined") window.localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch { /* Storage may be unavailable in private browsing. */ }
  }, [state]);
  const saveProfile = (profile: Profile) => setState(current => ({ ...current, profile }));
  const redeem = (reward: Reward) => setState(current => redeemReward(current, reward, new Date().toISOString()));
  return <EcoContext.Provider value={{ state, saveProfile, redeem }}>{children}</EcoContext.Provider>;
}
