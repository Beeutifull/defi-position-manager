import { WalletButton } from '@/features/wallet';

export function Header() {
  return (
    <header className="border-b border-border bg-surface/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <span className="text-lg font-bold text-white">◆</span>
          </div>
          <span className="text-lg font-semibold text-text-primary">
            DeFi Position Manager
          </span>
        </div>

        {/* Wallet Connection */}
        <WalletButton />
      </div>
    </header>
  );
}
