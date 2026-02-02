import { Card, CardHeader, CardContent, Skeleton } from '@/components/ui';

export function SimulatorSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left Panel Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Collateral Input */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-4 w-24" />
          </div>

          <div className="border-t border-border" />

          {/* Borrow Input */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-4 w-24" />
          </div>

          <div className="border-t border-border" />

          {/* Presets */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <div className="grid grid-cols-3 gap-2">
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
            </div>
          </div>

          <div className="border-t border-border" />

          {/* Slider */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-2 w-full rounded-full" />
          </div>
        </CardContent>
      </Card>

      {/* Right Panel Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Health Gauge */}
          <div className="flex flex-col items-center py-4">
            <Skeleton className="h-24 w-40 rounded-t-full" />
            <Skeleton className="mt-2 h-4 w-20" />
          </div>

          {/* Price Comparison */}
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-20 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
          </div>

          {/* Liquidation Price */}
          <Skeleton className="h-28 rounded-lg" />

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-16 rounded-lg" />
            <Skeleton className="h-16 rounded-lg" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
