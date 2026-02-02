import { cn } from '@/lib/utils';

interface Preset {
  name: string;
  label: string;
  collateral: number; // in ETH
  borrowRatio: number; // percentage of max borrow
  description: string;
  color: 'healthy' | 'warning' | 'danger';
}

const PRESETS: Preset[] = [
  {
    name: 'conservative',
    label: 'Conservative',
    collateral: 2,
    borrowRatio: 0.33, // ~33% of max = HF ~2.5
    description: 'HF ~2.5',
    color: 'healthy',
  },
  {
    name: 'moderate',
    label: 'Moderate',
    collateral: 2,
    borrowRatio: 0.5, // ~50% of max = HF ~1.65
    description: 'HF ~1.65',
    color: 'warning',
  },
  {
    name: 'aggressive',
    label: 'Aggressive',
    collateral: 2,
    borrowRatio: 0.67, // ~67% of max = HF ~1.23
    description: 'HF ~1.23',
    color: 'danger',
  },
];

// Aave V3 ETH Liquidation Threshold
const LIQUIDATION_THRESHOLD = 0.825;

interface PresetsProps {
  ethPrice: number;
  onSelect: (collateral: string, borrowAmount: string) => void;
}

export function Presets({ ethPrice, onSelect }: PresetsProps) {
  const handlePresetClick = (preset: Preset) => {
    const collateralValueUsd = preset.collateral * ethPrice;
    const maxBorrow = collateralValueUsd * LIQUIDATION_THRESHOLD;
    const borrowAmount = maxBorrow * preset.borrowRatio;

    onSelect(preset.collateral.toString(), borrowAmount.toFixed(0));
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-text-secondary">
        Quick Presets
      </label>
      <div className="grid grid-cols-3 gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => handlePresetClick(preset)}
            className={cn(
              'group relative rounded-lg border p-3 text-left transition-all',
              'hover:scale-[1.02] active:scale-[0.98]',
              preset.color === 'healthy' && 'border-healthy/30 bg-healthy/5 hover:border-healthy/50 hover:bg-healthy/10',
              preset.color === 'warning' && 'border-warning/30 bg-warning/5 hover:border-warning/50 hover:bg-warning/10',
              preset.color === 'danger' && 'border-danger/30 bg-danger/5 hover:border-danger/50 hover:bg-danger/10'
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'h-2 w-2 rounded-full',
                  preset.color === 'healthy' && 'bg-healthy',
                  preset.color === 'warning' && 'bg-warning',
                  preset.color === 'danger' && 'bg-danger'
                )}
              />
              <span className="text-sm font-medium text-text-primary">
                {preset.label}
              </span>
            </div>
            <p className="mt-1 text-xs text-text-tertiary">{preset.description}</p>
          </button>
        ))}
      </div>
      <p className="text-xs text-text-tertiary">
        Presets use {PRESETS[0].collateral} ETH as collateral
      </p>
    </div>
  );
}
