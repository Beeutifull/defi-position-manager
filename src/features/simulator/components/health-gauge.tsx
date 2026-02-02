import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HealthGaugeProps {
  healthFactor: number;
  size?: 'sm' | 'md' | 'lg';
}

type HealthStatus = 'healthy' | 'warning' | 'danger' | 'critical' | 'liquidated';

const getHealthStatus = (hf: number): HealthStatus => {
  if (hf >= 2.0) return 'healthy';
  if (hf >= 1.5) return 'warning';
  if (hf >= 1.2) return 'danger';
  if (hf >= 1.0) return 'critical';
  return 'liquidated';
};

const STATUS_CONFIG: Record<HealthStatus, { color: string; label: string; bgColor: string }> = {
  healthy: { color: 'text-healthy', label: 'HEALTHY', bgColor: 'stroke-healthy' },
  warning: { color: 'text-warning', label: 'WARNING', bgColor: 'stroke-warning' },
  danger: { color: 'text-danger', label: 'DANGER', bgColor: 'stroke-danger' },
  critical: { color: 'text-danger', label: 'CRITICAL', bgColor: 'stroke-danger' },
  liquidated: { color: 'text-danger', label: 'LIQUIDATED', bgColor: 'stroke-danger' },
};

const SIZE_CONFIG = {
  sm: { size: 120, strokeWidth: 8, fontSize: 'text-2xl' },
  md: { size: 160, strokeWidth: 10, fontSize: 'text-4xl' },
  lg: { size: 200, strokeWidth: 12, fontSize: 'text-5xl' },
};

export function HealthGauge({ healthFactor, size = 'md' }: HealthGaugeProps) {
  const status = getHealthStatus(healthFactor);
  const config = STATUS_CONFIG[status];
  const sizeConfig = SIZE_CONFIG[size];

  // SVG calculations
  const center = sizeConfig.size / 2;
  const radius = center - sizeConfig.strokeWidth;
  const circumference = 2 * Math.PI * radius;

  // Semi-circle (180 degrees = half circumference)
  const semiCircumference = circumference / 2;

  // Calculate fill based on health factor (0-3 range mapped to 0-100%)
  const clampedHF = Math.min(Math.max(healthFactor, 0), 3);
  const fillPercentage = (clampedHF / 3) * 100;
  const strokeDashoffset = semiCircumference - (semiCircumference * fillPercentage) / 100;

  // Display value (cap at 9.99 for display)
  const displayValue = healthFactor > 9.99 ? '9.99+' : healthFactor.toFixed(2);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: sizeConfig.size, height: sizeConfig.size / 2 + 20 }}>
        <svg
          width={sizeConfig.size}
          height={sizeConfig.size / 2 + sizeConfig.strokeWidth}
          className="overflow-visible"
        >
          {/* Background arc */}
          <path
            d={`M ${sizeConfig.strokeWidth} ${center} A ${radius} ${radius} 0 0 1 ${sizeConfig.size - sizeConfig.strokeWidth} ${center}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={sizeConfig.strokeWidth}
            strokeLinecap="round"
            className="text-surface-elevated"
          />

          {/* Filled arc */}
          <motion.path
            d={`M ${sizeConfig.strokeWidth} ${center} A ${radius} ${radius} 0 0 1 ${sizeConfig.size - sizeConfig.strokeWidth} ${center}`}
            fill="none"
            strokeWidth={sizeConfig.strokeWidth}
            strokeLinecap="round"
            className={config.bgColor}
            initial={{ strokeDasharray: semiCircumference, strokeDashoffset: semiCircumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </svg>

        {/* Center Value */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-end pb-2"
          style={{ height: sizeConfig.size / 2 + 20 }}
        >
          <motion.span
            className={cn(sizeConfig.fontSize, 'font-bold', config.color)}
            key={displayValue}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {displayValue}
          </motion.span>
        </div>
      </div>

      {/* Status Label */}
      <motion.span
        className={cn(
          'mt-1 text-sm font-semibold',
          config.color,
          status === 'critical' && 'animate-pulse'
        )}
        key={status}
        initial={{ y: -5, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {config.label}
      </motion.span>

      {/* Health Factor Scale */}
      <div className="mt-4 flex w-full max-w-[200px] justify-between text-xs text-text-tertiary">
        <span>0</span>
        <span className="text-danger">1.0</span>
        <span className="text-warning">1.5</span>
        <span className="text-healthy">2.0+</span>
      </div>
    </div>
  );
}
