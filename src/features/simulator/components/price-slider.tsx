import { cn } from '@/lib/utils';

interface PriceSliderProps {
  value: number; // -80 to +100
  onChange: (value: number) => void;
  disabled?: boolean;
}

export function PriceSlider({ value, onChange, disabled = false }: PriceSliderProps) {
  // Calculate color based on value
  const getSliderColor = () => {
    if (value < -40) return 'text-danger';
    if (value < -20) return 'text-warning';
    if (value < 20) return 'text-text-secondary';
    return 'text-healthy';
  };

  // Calculate background gradient position
  const getBackgroundStyle = () => {
    // Convert -80 to 100 range to 0-100%
    const percentage = ((value + 80) / 180) * 100;
    return {
      background: `linear-gradient(to right,
        var(--color-danger) 0%,
        var(--color-warning) 25%,
        var(--color-text-tertiary) 44%,
        var(--color-text-tertiary) 50%,
        var(--color-healthy) 100%)`,
      WebkitMask: `linear-gradient(to right, #fff ${percentage}%, rgba(255,255,255,0.3) ${percentage}%)`,
    };
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-secondary">
          Simulate Price Change
        </label>
        <span className={cn('text-sm font-bold', getSliderColor())}>
          {value > 0 ? '+' : ''}{value}%
        </span>
      </div>

      <p className="text-xs text-text-tertiary">
        What if ETH price {value >= 0 ? 'increases' : 'drops'}?
      </p>

      {/* Custom Slider */}
      <div className="relative py-2">
        <input
          type="range"
          min="-80"
          max="100"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          disabled={disabled}
          className={cn(
            'w-full cursor-pointer appearance-none rounded-full bg-surface h-2',
            '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5',
            '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white',
            '[&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer',
            '[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-accent',
            '[&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110',
            '[&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5',
            '[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white',
            '[&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-accent',
            '[&::-moz-range-thumb]:cursor-pointer',
            'disabled:cursor-not-allowed disabled:opacity-50'
          )}
          style={getBackgroundStyle()}
        />

        {/* Labels */}
        <div className="mt-2 flex justify-between text-xs text-text-tertiary">
          <span>-80%</span>
          <span className="text-text-secondary">0%</span>
          <span>+100%</span>
        </div>
      </div>

      {/* Quick Buttons */}
      <div className="flex gap-2">
        {[-50, -25, 0, 25, 50].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => onChange(preset)}
            disabled={disabled}
            className={cn(
              'flex-1 rounded-md py-1 text-xs font-medium transition-colors',
              value === preset
                ? 'bg-accent text-white'
                : 'bg-surface-elevated text-text-secondary hover:bg-surface hover:text-text-primary',
              'disabled:cursor-not-allowed disabled:opacity-50'
            )}
          >
            {preset > 0 ? '+' : ''}{preset}%
          </button>
        ))}
      </div>
    </div>
  );
}
