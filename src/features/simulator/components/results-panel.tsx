import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';
import { HealthGauge } from './health-gauge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface ResultsPanelProps {
  healthFactor: number;
  currentEthPrice: number;
  simulatedEthPrice: number;
  priceChange: number;
  liquidationPrice: number;
  bufferPercentage: number;
  maxBorrow: number;
  leverage: number;
}

export function ResultsPanel({
  healthFactor,
  currentEthPrice,
  simulatedEthPrice,
  priceChange,
  liquidationPrice,
  bufferPercentage,
  maxBorrow,
  leverage,
}: ResultsPanelProps) {
  const isDanger = healthFactor < 1.2;
  const showWarningBanner = healthFactor > 0 && healthFactor < 1.5;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Position</CardTitle>
        <span className="text-text-tertiary cursor-help" title="Simulated position results">
          ⓘ
        </span>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Health Gauge */}
        <div className="flex justify-center py-4">
          <HealthGauge healthFactor={healthFactor} size="md" />
        </div>

        {/* Price Comparison */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-background p-3">
            <p className="text-xs text-text-tertiary">Current ETH</p>
            <p className="text-lg font-semibold text-text-primary">
              ${currentEthPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="rounded-lg bg-background p-3">
            <p className="text-xs text-text-tertiary">Simulated</p>
            <motion.p
              className="text-lg font-semibold text-text-primary"
              key={simulatedEthPrice}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
            >
              ${simulatedEthPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </motion.p>
            <p className={cn(
              'text-xs',
              priceChange > 0 ? 'text-healthy' : priceChange < 0 ? 'text-danger' : 'text-text-tertiary'
            )}>
              {priceChange > 0 ? '↑' : priceChange < 0 ? '↓' : ''} {priceChange > 0 ? '+' : ''}{priceChange}%
            </p>
          </div>
        </div>

        {/* Liquidation Price */}
        <div className="rounded-lg border border-border bg-background p-4">
          <p className="text-sm text-text-secondary">Liquidation Price</p>
          <motion.p
            className="text-2xl font-bold text-text-primary"
            key={liquidationPrice}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
          >
            {liquidationPrice > 0
              ? `$${liquidationPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
              : '—'
            }
          </motion.p>

          {/* Buffer Progress Bar */}
          <div className="mt-3">
            <div className="h-2 overflow-hidden rounded-full bg-surface">
              <motion.div
                className={cn(
                  'h-full',
                  bufferPercentage > 50 ? 'bg-healthy' : bufferPercentage > 25 ? 'bg-warning' : 'bg-danger'
                )}
                initial={{ width: 0 }}
                animate={{ width: `${bufferPercentage}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="mt-1 text-xs text-text-tertiary">
              {bufferPercentage.toFixed(0)}% buffer until liquidation
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-background p-3">
            <p className="text-xs text-text-tertiary">Max Borrow</p>
            <p className="font-semibold text-text-primary">
              {maxBorrow > 0
                ? `$${maxBorrow.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
                : '—'
              }
            </p>
          </div>
          <div className="rounded-lg bg-background p-3">
            <p className="text-xs text-text-tertiary">Leverage</p>
            <p className="font-semibold text-text-primary">
              {leverage.toFixed(2)}x
            </p>
          </div>
        </div>

        {/* Warning Banner */}
        <AnimatePresence>
          {showWarningBanner && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={cn(
                'rounded-lg border p-4',
                isDanger
                  ? 'border-danger/50 bg-danger-muted'
                  : 'border-warning/50 bg-warning-muted'
              )}
            >
              <div className="flex items-start gap-3">
                <span className="text-xl">{isDanger ? '🚨' : '⚠️'}</span>
                <div>
                  <p className={cn('font-semibold', isDanger ? 'text-danger' : 'text-warning')}>
                    {isDanger ? 'DANGER' : 'WARNING'}
                  </p>
                  <p className="mt-1 text-sm text-text-secondary">
                    {isDanger
                      ? 'Position is at high risk of liquidation!'
                      : 'Health factor is getting low.'
                    }
                  </p>
                  <p className="mt-2 text-xs text-text-tertiary">
                    Consider:
                  </p>
                  <ul className="mt-1 list-inside list-disc text-xs text-text-tertiary">
                    <li>Adding more collateral</li>
                    <li>Reducing borrow amount</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
