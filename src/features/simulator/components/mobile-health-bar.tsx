import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface MobileHealthBarProps {
  healthFactor: number;
  isVisible: boolean;
}

type HealthStatus = 'healthy' | 'warning' | 'danger' | 'critical' | 'none';

const getHealthStatus = (hf: number): HealthStatus => {
  if (hf === 0) return 'none';
  if (hf >= 2.0) return 'healthy';
  if (hf >= 1.5) return 'warning';
  if (hf >= 1.2) return 'danger';
  return 'critical';
};

const STATUS_CONFIG: Record<HealthStatus, { color: string; bg: string; label: string }> = {
  none: { color: 'text-text-tertiary', bg: 'bg-surface', label: 'No Position' },
  healthy: { color: 'text-healthy', bg: 'bg-healthy/20', label: 'Healthy' },
  warning: { color: 'text-warning', bg: 'bg-warning/20', label: 'Warning' },
  danger: { color: 'text-danger', bg: 'bg-danger/20', label: 'Danger' },
  critical: { color: 'text-danger', bg: 'bg-danger/30', label: 'Critical' },
};

export function MobileHealthBar({ healthFactor, isVisible }: MobileHealthBarProps) {
  const status = getHealthStatus(healthFactor);
  const config = STATUS_CONFIG[status];

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className={cn(
        'fixed left-0 right-0 top-16 z-40 border-b border-border px-4 py-2',
        'backdrop-blur-md lg:hidden',
        config.bg
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={cn('text-sm font-medium', config.color)}>
            Health Factor
          </span>
          <span className={cn(
            'rounded-full px-2 py-0.5 text-xs font-medium',
            config.bg,
            config.color
          )}>
            {config.label}
          </span>
        </div>
        <motion.span
          className={cn('font-mono text-lg font-bold', config.color)}
          key={healthFactor}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
        >
          {healthFactor > 0 ? healthFactor.toFixed(2) : '—'}
        </motion.span>
      </div>
    </motion.div>
  );
}
