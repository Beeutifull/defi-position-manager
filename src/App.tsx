import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout';
import { SimulatorPanel, ResultsPanel, SimulatorSkeleton, MobileHealthBar, useSimulator, useEthPrice } from '@/features/simulator';

const FALLBACK_ETH_PRICE = 2000;

function App() {
  // Fetch real-time ETH price from DeFiLlama
  const { data: ethPrice, isLoading: isPriceLoading, isError } = useEthPrice();

  const currentPrice = ethPrice ?? FALLBACK_ETH_PRICE;

  const {
    state,
    setCollateral,
    setBorrowAmount,
    setPriceChange,
    results,
    currentEthPrice,
  } = useSimulator(currentPrice);

  // Show skeleton only on initial load
  const showSkeleton = isPriceLoading && !ethPrice;

  // Track scroll position for mobile health bar
  const [showMobileHealth, setShowMobileHealth] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show mobile health bar after scrolling 300px
      setShowMobileHealth(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Mobile Sticky Health Bar */}
      <AnimatePresence>
        {showMobileHealth && results.healthFactor > 0 && (
          <MobileHealthBar
            healthFactor={results.healthFactor}
            isVisible={showMobileHealth}
          />
        )}
      </AnimatePresence>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Hero Section */}
        <div className="mb-6 text-center sm:mb-8">
          <h1 className="text-2xl font-bold text-text-primary sm:text-3xl lg:text-4xl">
            Position Simulator
          </h1>
          <p className="mt-2 text-sm text-text-secondary sm:text-base">
            Simulate your DeFi position before committing real funds
          </p>
          {/* Live Price Indicator */}
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5">
            <span className={`h-2 w-2 rounded-full ${
              isError ? 'bg-danger' : isPriceLoading ? 'bg-warning animate-pulse' : 'bg-healthy'
            }`} />
            <span className="text-xs text-text-secondary sm:text-sm">
              ETH: <span className="font-mono font-medium text-text-primary">
                ${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="ml-1 text-xs text-text-tertiary">
                {isError ? '(offline)' : isPriceLoading ? '(updating...)' : '(live)'}
              </span>
            </span>
          </div>
        </div>

        {/* Main Content */}
        {showSkeleton ? (
          <SimulatorSkeleton />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* On mobile: Results first (Health Gauge), Simulator second */}
            {/* On desktop: Simulator left, Results right */}
            <div className="order-2 lg:order-1">
              <SimulatorPanel
                collateral={state.collateral}
                borrowAmount={state.borrowAmount}
                priceChange={state.priceChange}
                onCollateralChange={setCollateral}
                onBorrowChange={setBorrowAmount}
                onPriceChangeChange={setPriceChange}
                collateralValueUsd={results.collateralValueUsd}
                borrowValueUsd={results.borrowValueUsd}
                ethPrice={currentPrice}
              />
            </div>
            <div className="order-1 lg:order-2">
              <ResultsPanel
                healthFactor={results.healthFactor}
                currentEthPrice={currentEthPrice}
                simulatedEthPrice={results.simulatedEthPrice}
                priceChange={state.priceChange}
                liquidationPrice={results.liquidationPrice}
                bufferPercentage={results.bufferPercentage}
                maxBorrow={results.maxBorrow}
                leverage={results.leverage}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-text-tertiary sm:px-6 lg:px-8">
          <p>
            Built for{' '}
            <a
              href="https://defisaver.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              DeFi Saver
            </a>{' '}
            application
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
