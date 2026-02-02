# DeFi Position Manager

A mini DeFi Saver dashboard for simulating lending positions. Built as a portfolio project demonstrating modern React, Web3 integration, and polished UI/UX.

![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4.0-blue)

## Features

### Core Features
- **Wallet Connection** - Connect via MetaMask, Rainbow, Coinbase, or WalletConnect
- **Position Simulator** - Simulate collateral and borrow positions
- **Health Factor Gauge** - Visual indicator with animated SVG gauge
- **Price Simulation** - "What if" slider to simulate ETH price changes
- **Liquidation Warnings** - Real-time alerts when position becomes risky

### Additional Features
- **Live ETH Price** - Real-time price from DeFiLlama API (updates every 30s)
- **Quick Presets** - Conservative, Moderate, and Aggressive position presets
- **Mobile Responsive** - Optimized for all screen sizes
- **Smooth Animations** - Framer Motion powered transitions

## Tech Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | React 19, TypeScript, Vite |
| **Web3** | wagmi v2, viem, RainbowKit |
| **Styling** | Tailwind CSS 4, Framer Motion |
| **State** | TanStack Query |
| **API** | DeFiLlama (prices) |

## Getting Started

### Prerequisites
- Node.js 18+
- A WalletConnect Project ID ([Get one here](https://cloud.walletconnect.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/defi-position-manager.git
cd defi-position-manager

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Add your WalletConnect Project ID to .env
# VITE_WALLETCONNECT_PROJECT_ID=your_project_id

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer
│   └── ui/              # Button, Card, Input, Skeleton
├── features/
│   ├── simulator/       # Position simulator components & logic
│   │   ├── components/  # SimulatorPanel, ResultsPanel, HealthGauge
│   │   └── hooks/       # useSimulator, useEthPrice
│   └── wallet/          # Wallet connection components
├── providers/           # Web3Provider (wagmi, RainbowKit)
├── config/              # Wagmi configuration
└── lib/                 # Utilities (cn helper)
```

## Health Factor Calculation

Based on Aave V3 parameters:

```
Health Factor = (Collateral Value × Liquidation Threshold) / Borrowed Value

Where:
- Liquidation Threshold = 82.5% for ETH
- Liquidation occurs when HF < 1.0
```

| Health Factor | Status | Color |
|---------------|--------|-------|
| ≥ 2.0 | Healthy | 🟢 Green |
| 1.5 - 2.0 | Warning | 🟡 Yellow |
| 1.2 - 1.5 | Danger | 🟠 Orange |
| < 1.2 | Critical | 🔴 Red |

## Supported Networks

- Ethereum Mainnet
- Base
- Arbitrum
- Optimism
- Polygon
- Sepolia (testnet)
- Base Sepolia (testnet)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_WALLETCONNECT_PROJECT_ID` | WalletConnect Cloud Project ID |

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/defi-position-manager)

1. Click the button above or go to [vercel.com](https://vercel.com)
2. Import your repository
3. Add environment variable: `VITE_WALLETCONNECT_PROJECT_ID`
4. Deploy!

## License

MIT

---

Built for [DeFi Saver](https://defisaver.com) application
