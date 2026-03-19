// Mock data for eco credits - single source of truth
export const mockEcoCredits = {
  total: 840,
  electricity: 450,
  water: 390,
};

// Update this function to modify credits across the app
export const updateMockCredits = (electricity: number, water: number) => {
  mockEcoCredits.electricity = electricity;
  mockEcoCredits.water = water;
  mockEcoCredits.total = electricity + water;
};
