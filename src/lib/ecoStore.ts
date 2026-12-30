export type Profile = {
  name: string;
  email: string;
  phone: string;
  location: string;
  householdSize: string;
  propertyType: string;
};

export type Redemption = { rewardId: number; title: string; cost: number; date: string };
export type EcoState = { profile: Profile; balance: number; redemptions: Redemption[] };

export const initialState: EcoState = {
  profile: {
    name: "Ahmed Hassan",
    email: "ahmed.hassan@email.ae",
    phone: "+971 50 *** ****",
    location: "Dubai Marina",
    householdSize: "4",
    propertyType: "Apartment",
  },
  balance: 840,
  redemptions: [],
};

export function redeemReward(state: EcoState, reward: { id: number; title: string; cost: number }, date: string): EcoState {
  if (!Number.isFinite(reward.cost) || reward.cost <= 0 || state.balance < reward.cost) return state;
  return {
    ...state,
    balance: state.balance - reward.cost,
    redemptions: [...state.redemptions, { rewardId: reward.id, title: reward.title, cost: reward.cost, date }],
  };
}

export function parseStoredState(raw: string | null): EcoState {
  if (!raw) return initialState;
  try {
    const data = JSON.parse(raw);
    const profile = data?.profile;
    if (!profile || !Object.keys(initialState.profile).every(key => typeof profile[key] === "string")
      || !Number.isFinite(data.balance) || data.balance < 0 || !Array.isArray(data.redemptions)
      || !data.redemptions.every((r: Redemption) => r && Number.isFinite(r.rewardId) && typeof r.title === "string"
        && Number.isFinite(r.cost) && r.cost > 0 && typeof r.date === "string")) return initialState;
    return data as EcoState;
  } catch {
    return initialState;
  }
}
