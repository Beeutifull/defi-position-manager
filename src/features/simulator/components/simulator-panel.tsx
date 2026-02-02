import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';
import { TokenInput } from './token-input';
import { PriceSlider } from './price-slider';
import { Presets } from './presets';

interface SimulatorPanelProps {
  collateral: string;
  borrowAmount: string;
  priceChange: number;
  onCollateralChange: (value: string) => void;
  onBorrowChange: (value: string) => void;
  onPriceChangeChange: (value: number) => void;
  collateralValueUsd: number;
  borrowValueUsd: number;
  ethPrice: number;
}

export function SimulatorPanel({
  collateral,
  borrowAmount,
  priceChange,
  onCollateralChange,
  onBorrowChange,
  onPriceChangeChange,
  collateralValueUsd,
  borrowValueUsd,
  ethPrice,
}: SimulatorPanelProps) {
  const handlePresetSelect = (presetCollateral: string, presetBorrow: string) => {
    onCollateralChange(presetCollateral);
    onBorrowChange(presetBorrow);
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle>Position Simulator</CardTitle>
        <span className="text-text-tertiary cursor-help" title="Simulate a DeFi lending position">
          ⓘ
        </span>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Collateral Input */}
        <TokenInput
          label="Collateral"
          value={collateral}
          onChange={onCollateralChange}
          token="ETH"
          usdValue={collateralValueUsd}
        />

        <div className="border-t border-border" />

        {/* Borrow Input */}
        <TokenInput
          label="Borrow Amount"
          value={borrowAmount}
          onChange={onBorrowChange}
          token="DAI"
          usdValue={borrowValueUsd}
        />

        <div className="border-t border-border" />

        {/* Presets */}
        <Presets ethPrice={ethPrice} onSelect={handlePresetSelect} />

        <div className="border-t border-border" />

        {/* Price Slider */}
        <PriceSlider
          value={priceChange}
          onChange={onPriceChangeChange}
        />
      </CardContent>
    </Card>
  );
}
