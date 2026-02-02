import { useState, useMemo } from 'react';

// Aave V3 Mainnet parameters for ETH
const LIQUIDATION_THRESHOLD = 0.825; // 82.5%
const DEFAULT_ETH_PRICE = 2000; // Default ETH price in USD

interface SimulatorState {
  collateral: string;
  borrowAmount: string;
  priceChange: number;
}

interface SimulatorResults {
  healthFactor: number;
  liquidationPrice: number;
  maxBorrow: number;
  leverage: number;
  collateralValueUsd: number;
  borrowValueUsd: number;
  simulatedEthPrice: number;
  bufferPercentage: number;
}

export function useSimulator(currentEthPrice: number = DEFAULT_ETH_PRICE) {
  const [state, setState] = useState<SimulatorState>({
    collateral: '',
    borrowAmount: '',
    priceChange: 0,
  });

  const setCollateral = (value: string) => {
    setState((prev) => ({ ...prev, collateral: value }));
  };

  const setBorrowAmount = (value: string) => {
    setState((prev) => ({ ...prev, borrowAmount: value }));
  };

  const setPriceChange = (value: number) => {
    setState((prev) => ({ ...prev, priceChange: value }));
  };

  const results = useMemo((): SimulatorResults => {
    const collateralAmount = parseFloat(state.collateral) || 0;
    const borrowAmount = parseFloat(state.borrowAmount) || 0;

    // Simulated ETH price based on slider
    const simulatedEthPrice = currentEthPrice * (1 + state.priceChange / 100);

    // Collateral value in USD (at simulated price)
    const collateralValueUsd = collateralAmount * simulatedEthPrice;

    // Borrow value in USD (DAI is 1:1 with USD)
    const borrowValueUsd = borrowAmount;

    // Health Factor calculation
    // HF = (Collateral Value × Liquidation Threshold) / Borrowed Value
    let healthFactor = 0;
    if (borrowAmount > 0) {
      healthFactor = (collateralValueUsd * LIQUIDATION_THRESHOLD) / borrowValueUsd;
    } else if (collateralAmount > 0) {
      healthFactor = Infinity; // No debt = infinite health
    }

    // Liquidation Price calculation
    // Liquidation occurs when HF = 1
    // 1 = (collateralAmount × liquidationPrice × LT) / borrowAmount
    // liquidationPrice = borrowAmount / (collateralAmount × LT)
    let liquidationPrice = 0;
    if (collateralAmount > 0 && borrowAmount > 0) {
      liquidationPrice = borrowAmount / (collateralAmount * LIQUIDATION_THRESHOLD);
    }

    // Max borrow at current simulated price (to maintain HF = 1.5 as safe minimum)
    const safeHF = 1.5;
    const maxBorrow = (collateralValueUsd * LIQUIDATION_THRESHOLD) / safeHF;

    // Leverage calculation
    // Leverage = Total Exposure / Equity
    // Equity = Collateral Value - Borrow Value
    let leverage = 1;
    if (collateralValueUsd > 0) {
      const equity = collateralValueUsd - borrowValueUsd;
      if (equity > 0) {
        leverage = collateralValueUsd / equity;
      }
    }

    // Buffer percentage until liquidation
    let bufferPercentage = 100;
    if (liquidationPrice > 0 && simulatedEthPrice > 0) {
      bufferPercentage = ((simulatedEthPrice - liquidationPrice) / simulatedEthPrice) * 100;
      bufferPercentage = Math.max(0, Math.min(100, bufferPercentage));
    }

    return {
      healthFactor: Math.min(healthFactor, 99.99), // Cap for display
      liquidationPrice,
      maxBorrow,
      leverage,
      collateralValueUsd,
      borrowValueUsd,
      simulatedEthPrice,
      bufferPercentage,
    };
  }, [state.collateral, state.borrowAmount, state.priceChange, currentEthPrice]);

  return {
    state,
    setCollateral,
    setBorrowAmount,
    setPriceChange,
    results,
    currentEthPrice,
  };
}
