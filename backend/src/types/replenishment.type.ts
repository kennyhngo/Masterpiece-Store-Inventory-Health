export interface ReplenishmentSuggestion {
  productId: number;
  productName: string;
  onHand: number;
  parLevel: number;
  suggestedOrder: number;
}

export interface ReplenishmentResult {
  storeId: number;
  assumptions: {
    leadTimeDays: number;
    maxTotalUnits: number;
  };
  totalUnitsSuggested: number;
  suggestions: ReplenishmentSuggestion[];
}