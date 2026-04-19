import { UserInput, HeuristicsResult } from "./schema";

export const EMISSION_FACTORS = {
  transport: {
    car: 0.21,
    ev: 0.05,
    public: 0.08,
    bike: 0
  },
  diet: {
    veg: 1.5,
    mixed: 2.5,
    "non-veg": 3.5
  },
  electricity: 0.82 // kg per kWh
};

export function calculateHeuristics(input: UserInput): HeuristicsResult {
  const commuteFactor = EMISSION_FACTORS.transport[input.transport] ?? 0.21;
  const commuteEmissions = input.commute_km_per_day * commuteFactor * 30;

  const dietFactor = EMISSION_FACTORS.diet[input.diet] ?? 2.5;
  const dietEmissions = dietFactor * 30;

  // Electricity: Factor in renewable energy %
  const baseElectricityEmissions = (input.electricity_kwh_per_month ?? 0) * EMISSION_FACTORS.electricity;
  const renewableOffset = (input.renewable_percent ?? 0) / 100;
  const electricityEmissions = baseElectricityEmissions * (1 - renewableOffset);

  return {
    commute: Number(commuteEmissions.toFixed(2)),
    diet: Number(dietEmissions.toFixed(2)),
    electricity: Number(electricityEmissions.toFixed(2)),
    total: Number(
      (commuteEmissions + dietEmissions + electricityEmissions).toFixed(2)
    ),
  };
}
