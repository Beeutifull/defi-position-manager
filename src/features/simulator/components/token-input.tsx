import { cn } from '@/lib/utils';

interface TokenInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  token: 'ETH' | 'DAI';
  usdValue: number;
  onMax?: () => void;
  disabled?: boolean;
}

const TOKEN_ICONS: Record<string, string> = {
  ETH: '⟠',
  DAI: '◈',
};

export function TokenInput({
  label,
  value,
  onChange,
  token,
  usdValue,
  onMax,
  disabled = false,
}: TokenInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-text-secondary">{label}</label>
      <div
        className={cn(
          'flex items-center gap-2 rounded-lg border border-border bg-background p-3',
          'transition-all focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20',
          disabled && 'opacity-50'
        )}
      >
        {/* Token Icon */}
        <span className="text-2xl">{TOKEN_ICONS[token]}</span>

        {/* Input */}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.0"
          disabled={disabled}
          min="0"
          step="any"
          className={cn(
            'flex-1 bg-transparent text-lg font-medium text-text-primary outline-none',
            'placeholder:text-text-tertiary',
            '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
          )}
        />

        {/* Token Badge */}
        <span className="rounded-md bg-surface-elevated px-2 py-1 text-sm font-medium text-text-secondary">
          {token}
        </span>

        {/* Max Button */}
        {onMax && (
          <button
            type="button"
            onClick={onMax}
            disabled={disabled}
            className={cn(
              'rounded-md bg-accent/10 px-2 py-1 text-sm font-medium text-accent',
              'transition-colors hover:bg-accent/20',
              'disabled:cursor-not-allowed disabled:opacity-50'
            )}
          >
            MAX
          </button>
        )}
      </div>

      {/* USD Value */}
      <p className="text-sm text-text-tertiary">
        ≈ ${usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
    </div>
  );
}
