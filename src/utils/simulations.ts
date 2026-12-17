/**
 * Pure economic calculation & simulation logic for ECONOMY INSIDE.
 * All formulas are deterministic, unit-checked, and represent simplified
 * educational models (explicitly flagged in the UI).
 */

export interface ScaleCostResult {
  totalCost: number;
  unitCost: number;
  unitProfitAtPrice: number;
  totalProfitAtPrice: number;
  breakEvenUnits: number | null;
}

/**
 * Story 02: Economies of scale (Fixed cost + Variable cost * qty)
 */
export function calculateScaleEconomics(
  fixedCost: number,
  variableCostPerUnit: number,
  quantity: number,
  sellingPrice: number
): ScaleCostResult {
  const safeQty = Math.max(1, Math.round(quantity));
  const totalCost = fixedCost + variableCostPerUnit * safeQty;
  const unitCost = totalCost / safeQty;
  const unitProfitAtPrice = sellingPrice - unitCost;
  const totalProfitAtPrice = (sellingPrice - variableCostPerUnit) * safeQty - fixedCost;
  const contributionMargin = sellingPrice - variableCostPerUnit;
  const breakEvenUnits =
    contributionMargin > 0 ? Math.ceil(fixedCost / contributionMargin) : null;

  return {
    totalCost,
    unitCost,
    unitProfitAtPrice,
    totalProfitAtPrice,
    breakEvenUnits,
  };
}

/**
 * Story 03: Scarcity & Demand/Supply equilibrium price model (educational linear approximation)
 */
export function calculateScarcityMarket(
  supplyQty: number,
  demandCount: number,
  basePrice: number
): {
  marketPrice: number;
  premiumRate: number;
  excessDemand: number;
  status: 'shortage' | 'balanced' | 'surplus';
} {
  const safeSupply = Math.max(1, supplyQty);
  const ratio = demandCount / safeSupply;
  // Educational multiplier: when demand equals supply (ratio=1), price stays near basePrice.
  // Bounded between 0.4x and 6.0x so classroom sliders remain legible.
  const multiplier = Math.min(6, Math.max(0.4, Math.pow(ratio, 0.85)));
  const marketPrice = Math.round((basePrice * multiplier) / 100) * 100;
  const premiumRate = Math.round(((marketPrice - basePrice) / basePrice) * 100);
  const excessDemand = demandCount - safeSupply;
  const status =
    ratio > 1.15 ? 'shortage' : ratio < 0.85 ? 'surplus' : 'balanced';

  return {
    marketPrice,
    premiumRate,
    excessDemand,
    status,
  };
}

export interface SubscriptionItemInput {
  id: string;
  name: string;
  monthlyFee: number;
  usesPerMonth: number;
  singleUseAlternative: number;
  enabled: boolean;
}

/**
 * Story 04: Subscription calculator
 */
export function calculateSubscriptionSummary(items: SubscriptionItemInput[]) {
  const active = items.filter((i) => i.enabled);
  const monthlyTotal = active.reduce((sum, i) => sum + i.monthlyFee, 0);
  const annualTotal = monthlyTotal * 12;

  const itemBreakdowns = active.map((item) => {
    const uses = Math.max(0, item.usesPerMonth);
    const costPerUse = uses > 0 ? Math.round(item.monthlyFee / uses) : item.monthlyFee;
    const payPerUseCost = uses * item.singleUseAlternative;
    const isSubscriptionCheaper = uses > 0 && item.monthlyFee <= payPerUseCost;
    return {
      ...item,
      costPerUse,
      payPerUseCost,
      isSubscriptionCheaper,
    };
  });

  return {
    activeCount: active.length,
    monthlyTotal,
    annualTotal,
    itemBreakdowns,
  };
}

/**
 * Story 06: Freemium game virtual revenue model
 */
export function calculateFreemiumRevenue(
  mau: number,
  payerRatePercent: number,
  arppu: number,
  operatingCost: number
) {
  const safeMau = Math.max(0, mau);
  const safeRate = Math.min(100, Math.max(0, payerRatePercent));
  const payingUsers = Math.round(safeMau * (safeRate / 100));
  const freeUsers = Math.max(0, safeMau - payingUsers);
  const grossRevenue = payingUsers * arppu;
  const operatingProfit = grossRevenue - operatingCost;

  return {
    payingUsers,
    freeUsers,
    grossRevenue,
    operatingProfit,
  };
}

/**
 * Story 07: 1+1 vs single purchase rationalization
 */
export function calculateOnePlusOneChoice(
  unitPrice: number,
  neededQty: number,
  promoType: 'single' | 'onePlusOne' | 'bundle3'
) {
  const safeNeeded = Math.max(1, neededQty);
  let purchasedQty = safeNeeded;
  let totalPaid = unitPrice * safeNeeded;

  if (promoType === 'onePlusOne') {
    // 1+1 gives pairs of 2 for price of 1 each pair
    const pairs = Math.ceil(safeNeeded / 2);
    purchasedQty = pairs * 2;
    totalPaid = pairs * unitPrice;
  } else if (promoType === 'bundle3') {
    // 2+1 gives sets of 3 for price of 2
    const sets = Math.ceil(safeNeeded / 3);
    purchasedQty = sets * 3;
    totalPaid = sets * unitPrice * 2;
  }

  const unusedQty = Math.max(0, purchasedQty - safeNeeded);
  const unitPricePaid = Math.round(totalPaid / purchasedQty);
  const effectiveCostPerNeeded = Math.round(totalPaid / safeNeeded);
  const singleOnlyTotal = safeNeeded * unitPrice;
  const extraSpend = totalPaid - singleOnlyTotal;

  return {
    purchasedQty,
    totalPaid,
    unusedQty,
    unitPricePaid,
    effectiveCostPerNeeded,
    singleOnlyTotal,
    extraSpend,
  };
}

/**
 * Ep2 Story 02: Monthly net salary & budget allocation
 */
export function calculateBudgetAllocation(
  netIncome: number,
  expenses: {
    housing: number;
    food: number;
    transportAndComms: number;
    leisureAndOther: number;
  }
) {
  const totalSpent =
    expenses.housing +
    expenses.food +
    expenses.transportAndComms +
    expenses.leisureAndOther;
  const remaining = netIncome - totalSpent;
  const savingsRate = netIncome > 0 ? Math.round((remaining / netIncome) * 1000) / 10 : 0;
  const expenseRatio = netIncome > 0 ? Math.round((totalSpent / netIncome) * 1000) / 10 : 0;

  return {
    totalSpent,
    remaining,
    savingsRate,
    expenseRatio,
    isDeficit: remaining < 0,
  };
}

/**
 * Ep2 Story 03: Compound interest & real purchasing power
 */
export function calculateCompoundAndRealValue(
  principalManwon: number,
  annualRatePercent: number,
  years: number,
  inflationPercent: number
) {
  const r = annualRatePercent / 100;
  const i = inflationPercent / 100;
  const safeYears = Math.max(1, years);

  const series = Array.from({ length: safeYears + 1 }, (_, year) => {
    const simpleNominal = Math.round(principalManwon * (1 + r * year));
    const compoundNominal = Math.round(principalManwon * Math.pow(1 + r, year));
    const realValue = Math.round(compoundNominal / Math.pow(1 + i, year));
    return {
      year,
      simpleNominal,
      compoundNominal,
      realValue,
    };
  });

  const finalPoint = series[series.length - 1];
  // Required annual compound rate to double principal in `safeYears`
  const requiredCagrToDouble = (Math.pow(2, 1 / safeYears) - 1) * 100;

  return {
    series,
    finalSimple: finalPoint.simpleNominal,
    finalCompound: finalPoint.compoundNominal,
    finalReal: finalPoint.realValue,
    requiredCagrToDouble: Math.round(requiredCagrToDouble * 100) / 100,
  };
}

/**
 * Ep2 Story 04: Rent vs Mortgage (equal principal & interest amortization)
 */
export function calculateHousingComparison(
  monthlyRentManwon: number,
  homePriceManwon: number,
  loanPrincipalManwon: number,
  annualInterestPercent: number,
  loanYears: number
) {
  const ownCapitalManwon = Math.max(0, homePriceManwon - loanPrincipalManwon);
  const months = Math.max(12, loanYears * 12);
  const monthlyRate = annualInterestPercent / 100 / 12;

  let monthlyPaymentManwon = 0;
  if (loanPrincipalManwon > 0) {
    if (monthlyRate === 0) {
      monthlyPaymentManwon = loanPrincipalManwon / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      monthlyPaymentManwon =
        (loanPrincipalManwon * (monthlyRate * factor)) / (factor - 1);
    }
  }

  const firstMonthInterestManwon = loanPrincipalManwon * monthlyRate;
  const firstMonthPrincipalManwon = Math.max(
    0,
    monthlyPaymentManwon - firstMonthInterestManwon
  );
  const totalLoanPaymentManwon = monthlyPaymentManwon * months;
  const totalInterestManwon = Math.max(
    0,
    totalLoanPaymentManwon - loanPrincipalManwon
  );

  return {
    ownCapitalManwon,
    monthlyPaymentManwon: Math.round(monthlyPaymentManwon * 10) / 10,
    firstMonthInterestManwon: Math.round(firstMonthInterestManwon * 10) / 10,
    firstMonthPrincipalManwon: Math.round(firstMonthPrincipalManwon * 10) / 10,
    totalInterestManwon: Math.round(totalInterestManwon),
    monthlyRentManwon,
    tenYearRentOutflowManwon: monthlyRentManwon * 120,
  };
}

/**
 * Ep2 Story 05: Stock unrealized PnL & market capitalization change
 */
export function calculateStockValuation(
  sharesOwned: number,
  buyPrice: number,
  currentPrice: number,
  totalIssuedShares: number
) {
  const investedAmount = sharesOwned * buyPrice;
  const currentValuation = sharesOwned * currentPrice;
  const unrealizedPnl = currentValuation - investedAmount;
  const returnPercent =
    investedAmount > 0
      ? Math.round((unrealizedPnl / investedAmount) * 1000) / 10
      : 0;

  const initialMarketCap = totalIssuedShares * buyPrice;
  const currentMarketCap = totalIssuedShares * currentPrice;
  const marketCapDelta = currentMarketCap - initialMarketCap;

  return {
    investedAmount,
    currentValuation,
    unrealizedPnl,
    returnPercent,
    initialMarketCap,
    currentMarketCap,
    marketCapDelta,
  };
}

/**
 * Ep2 Story 06: Money supply vs Goods supply educational price-level model
 */
export function calculateMacroPricePressure(
  moneyMultiplier: number, // 1.0 = baseline, 2.0 = doubled demand/money
  goodsSupplyMultiplier: number // 1.0 = fixed output, 1.5 = +50% output
) {
  const safeGoods = Math.max(0.5, goodsSupplyMultiplier);
  // Simplified Quantity Theory intuition (P ~ M/Y, velocity held constant in classroom model)
  const priceIndex = Math.round((moneyMultiplier / safeGoods) * 100);
  const purchasingPowerIndex = Math.round((100 / priceIndex) * 100);

  return {
    priceIndex,
    purchasingPowerIndex,
    priceChangePercent: priceIndex - 100,
  };
}

/**
 * Ep2 Story 07: Work-life choice comparison (Annual salary vs weekly hours)
 */
export function calculateHourlyTradeoff(
  annualSalaryManwon: number,
  dailyWorkHours: number,
  commuteHoursPerDay: number = 1.5,
  workDaysPerYear: number = 250
) {
  const annualWorkHours = Math.max(1, dailyWorkHours * workDaysPerYear);
  const annualTotalCommittedHours = Math.max(
    1,
    (dailyWorkHours + commuteHoursPerDay) * workDaysPerYear
  );
  const hourlyWageWon = Math.round((annualSalaryManwon * 10000) / annualWorkHours);
  const effectiveHourlyWithCommuteWon = Math.round(
    (annualSalaryManwon * 10000) / annualTotalCommittedHours
  );
  const freeHoursPerWorkday = Math.max(
    0,
    24 - 8 - dailyWorkHours - commuteHoursPerDay // assuming 8h sleep
  );

  return {
    annualWorkHours,
    hourlyWageWon,
    effectiveHourlyWithCommuteWon,
    freeHoursPerWorkday: Math.round(freeHoursPerWorkday * 10) / 10,
  };
}
