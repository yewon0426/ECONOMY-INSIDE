import React from 'react';
import { SimulationId } from '../../types/economy';
import {
  DeliveryFlowSim,
  ScaleEconomicsSim,
  ScarcityMarketSim,
  SubscriptionCalcSim,
  AttentionEconomySim,
  FreemiumGameSim,
  OnePlusOneSim,
} from './Ep1Simulations';
import {
  AiTaskExplorerSim,
  SalaryBudgetSim,
  CompoundRealValueSim,
  HousingComparisonSim,
  StockValuationSim,
  MacroMoneySupplySim,
  WorkLifeTradeoffSim,
} from './Ep2Simulations';

interface SimulationRegistryProps {
  simulationId: SimulationId;
}

export const SimulationRegistry: React.FC<SimulationRegistryProps> = ({
  simulationId,
}) => {
  switch (simulationId) {
    case 'ep1-s1-delivery':
      return <DeliveryFlowSim />;
    case 'ep1-s2-scale':
      return <ScaleEconomicsSim />;
    case 'ep1-s3-scarcity':
      return <ScarcityMarketSim />;
    case 'ep1-s4-subscription':
      return <SubscriptionCalcSim />;
    case 'ep1-s5-attention':
      return <AttentionEconomySim />;
    case 'ep1-s6-freemium':
      return <FreemiumGameSim />;
    case 'ep1-s7-oneplusone':
      return <OnePlusOneSim />;
    case 'ep2-s1-ai-tasks':
      return <AiTaskExplorerSim />;
    case 'ep2-s2-salary-budget':
      return <SalaryBudgetSim />;
    case 'ep2-s3-compound':
      return <CompoundRealValueSim />;
    case 'ep2-s4-housing':
      return <HousingComparisonSim />;
    case 'ep2-s5-stocks':
      return <StockValuationSim />;
    case 'ep2-s6-money-supply':
      return <MacroMoneySupplySim />;
    case 'ep2-s7-work-life':
      return <WorkLifeTradeoffSim />;
  }
};
