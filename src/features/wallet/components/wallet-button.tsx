import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';

export function WalletButton() {
  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        const ready = mounted && authenticationStatus !== 'loading';
        const connected =
          ready &&
          account &&
          chain &&
          (!authenticationStatus || authenticationStatus === 'authenticated');

        return (
          <div
            {...(!ready && {
              'aria-hidden': true,
              style: {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none',
              },
            })}
          >
            {(() => {
              // Not connected
              if (!connected) {
                return (
                  <Button onClick={openConnectModal} variant="primary">
                    Connect Wallet
                  </Button>
                );
              }

              // Wrong network
              if (chain.unsupported) {
                return (
                  <Button onClick={openChainModal} variant="danger">
                    <span className="flex items-center gap-2">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                      Wrong Network
                    </span>
                  </Button>
                );
              }

              // Connected
              return (
                <div className="flex items-center gap-2">
                  {/* Chain Button */}
                  <button
                    onClick={openChainModal}
                    className={cn(
                      'flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2',
                      'transition-all hover:border-border-hover hover:bg-surface-elevated'
                    )}
                    type="button"
                  >
                    {chain.hasIcon && (
                      <div
                        className="h-5 w-5 overflow-hidden rounded-full"
                        style={{ background: chain.iconBackground }}
                      >
                        {chain.iconUrl && (
                          <img
                            alt={chain.name ?? 'Chain icon'}
                            src={chain.iconUrl}
                            className="h-5 w-5"
                          />
                        )}
                      </div>
                    )}
                    <span className="hidden text-sm text-text-primary sm:block">
                      {chain.name}
                    </span>
                    <svg
                      className="h-4 w-4 text-text-tertiary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Account Button */}
                  <button
                    onClick={openAccountModal}
                    className={cn(
                      'flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2',
                      'transition-all hover:border-border-hover hover:bg-surface-elevated'
                    )}
                    type="button"
                  >
                    {/* Status indicator */}
                    <div className="h-2 w-2 rounded-full bg-healthy" />

                    {/* Address */}
                    <span className="font-mono text-sm text-text-primary">
                      {account.displayName}
                    </span>

                    {/* Balance */}
                    {account.displayBalance && (
                      <span className="hidden text-sm text-text-secondary sm:block">
                        ({account.displayBalance})
                      </span>
                    )}

                    <svg
                      className="h-4 w-4 text-text-tertiary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
