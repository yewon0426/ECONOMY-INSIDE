import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateScaleEconomics,
  calculateScarcityMarket,
  calculateSubscriptionSummary,
  calculateFreemiumRevenue,
  calculateOnePlusOneChoice,
  calculateBudgetAllocation,
  calculateCompoundAndRealValue,
  calculateHousingComparison,
  calculateStockValuation,
  calculateMacroPricePressure,
  calculateHourlyTradeoff,
} from './simulations';

test('calculateScaleEconomics lowers unit cost as production scales', () => {
  const smallBatch = calculateScaleEconomics(10_000_000, 1_500, 1_000, 3_000);
  const largeBatch = calculateScaleEconomics(10_000_000, 1_500, 20_000, 3_000);
  assert.equal(smallBatch.unitCost, 11_500);
  assert.equal(largeBatch.unitCost, 2_000);
  assert.equal(largeBatch.unitProfitAtPrice, 1_000);
  assert.equal(smallBatch.breakEvenUnits, 6_667);
});

test('calculateScarcityMarket reflects excess demand and surplus', () => {
  const highDemand = calculateScarcityMarket(100, 500, 20_000);
  assert.equal(highDemand.status, 'shortage');
  assert.ok(highDemand.marketPrice > 20_000);
  assert.equal(highDemand.excessDemand, 400);

  const surplus = calculateScarcityMarket(500, 100, 20_000);
  assert.equal(surplus.status, 'surplus');
  assert.ok(surplus.marketPrice < 20_000);
});

test('calculateSubscriptionSummary totals monthly, annual, and cost-per-use', () => {
  const result = calculateSubscriptionSummary([
    { id: 'ott', name: 'OTT', monthlyFee: 13_500, usesPerMonth: 10, singleUseAlternative: 2_500, enabled: true },
    { id: 'ai', name: 'AI', monthlyFee: 29_000, usesPerMonth: 2, singleUseAlternative: 3_000, enabled: true },
    { id: 'game', name: 'Game', monthlyFee: 9_900, usesPerMonth: 15, singleUseAlternative: 1_500, enabled: false },
  ]);
  assert.equal(result.activeCount, 2);
  assert.equal(result.monthlyTotal, 42_500);
  assert.equal(result.annualTotal, 510_000);
  assert.equal(result.itemBreakdowns[0].costPerUse, 1_350);
  assert.equal(result.itemBreakdowns[0].isSubscriptionCheaper, true);
  assert.equal(result.itemBreakdowns[1].isSubscriptionCheaper, false);
});

test('calculateFreemiumRevenue computes paying users and operating profit', () => {
  const res = calculateFreemiumRevenue(100_000, 5, 25_000, 80_000_000);
  assert.equal(res.payingUsers, 5_000);
  assert.equal(res.freeUsers, 95_000);
  assert.equal(res.grossRevenue, 125_000_000);
  assert.equal(res.operatingProfit, 45_000_000);
});

test('calculateOnePlusOneChoice identifies extra spend when only 1 is needed', () => {
  const single = calculateOnePlusOneChoice(2_000, 1, 'single');
  const onePlusOne = calculateOnePlusOneChoice(2_000, 1, 'onePlusOne');
  assert.equal(single.totalPaid, 2_000);
  assert.equal(onePlusOne.purchasedQty, 2);
  assert.equal(onePlusOne.unusedQty, 1);
  assert.equal(onePlusOne.unitPricePaid, 1_000);
  assert.equal(onePlusOne.effectiveCostPerNeeded, 2_000);
});

test('calculateBudgetAllocation computes remaining and savings rate accurately', () => {
  const budget = calculateBudgetAllocation(265, {
    housing: 75,
    food: 55,
    transportAndComms: 25,
    leisureAndOther: 45,
  });
  assert.equal(budget.totalSpent, 200);
  assert.equal(budget.remaining, 65);
  assert.equal(budget.savingsRate, 24.5);
  assert.equal(budget.isDeficit, false);
});

test('calculateCompoundAndRealValue calculates 1억 -> 2억 required CAGR in 10 years (~7.18%)', () => {
  const res = calculateCompoundAndRealValue(10_000, 7.18, 10, 2.5);
  assert.equal(res.requiredCagrToDouble, 7.18);
  assert.ok(Math.abs(res.finalCompound - 20_005) <= 20);
  assert.ok(res.finalReal < res.finalCompound);
  assert.ok(res.finalSimple < res.finalCompound);
});

test('calculateHousingComparison distinguishes monthly payment, first-month interest, and total interest', () => {
  const res = calculateHousingComparison(90, 50_000, 30_000, 4.0, 30);
  assert.equal(res.ownCapitalManwon, 20_000);
  // 3억 at 4% 30-year PMT ~ 143.2만 원/월, first month interest = 30000 * 0.04 / 12 = 100만 원
  assert.equal(res.firstMonthInterestManwon, 100);
  assert.ok(res.monthlyPaymentManwon > 140 && res.monthlyPaymentManwon < 146);
  assert.ok(res.firstMonthPrincipalManwon > 40);
});

test('calculateStockValuation computes unrealized PnL and market cap delta accurately', () => {
  const res = calculateStockValuation(100, 50_000, 35_000, 10_000_000);
  assert.equal(res.investedAmount, 5_000_000);
  assert.equal(res.currentValuation, 3_500_000);
  assert.equal(res.unrealizedPnl, -1_500_000);
  assert.equal(res.returnPercent, -30);
  assert.equal(res.marketCapDelta, -150_000_000_000);
});

test('calculateMacroPricePressure shows lower price pressure when goods supply grows with demand', () => {
  const fixedSupply = calculateMacroPricePressure(2.0, 1.0);
  const growingSupply = calculateMacroPricePressure(2.0, 2.0);
  assert.equal(fixedSupply.priceIndex, 200);
  assert.equal(fixedSupply.purchasingPowerIndex, 50);
  assert.equal(growingSupply.priceIndex, 100);
  assert.equal(growingSupply.purchasingPowerIndex, 100);
});

test('calculateHourlyTradeoff compares annual salary vs daily hours', () => {
  const highPayLongHours = calculateHourlyTradeoff(10_000, 11, 2, 250);
  const balancedPayShortHours = calculateHourlyTradeoff(4_800, 4, 1, 250);
  assert.equal(highPayLongHours.annualWorkHours, 2_750);
  assert.equal(balancedPayShortHours.annualWorkHours, 1_000);
  assert.equal(balancedPayShortHours.hourlyWageWon, 48_000);
  assert.ok(balancedPayShortHours.hourlyWageWon > highPayLongHours.hourlyWageWon);
  assert.ok(balancedPayShortHours.freeHoursPerWorkday > highPayLongHours.freeHoursPerWorkday);
});
