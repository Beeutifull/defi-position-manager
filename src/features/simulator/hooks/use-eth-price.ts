import { useQuery } from '@tanstack/react-query';

const DEFILLAMA_API = 'https://coins.llama.fi/prices/current/coingecko:ethereum';
const REFETCH_INTERVAL = 30000; // 30 seconds

interface DefiLlamaResponse {
  coins: {
    'coingecko:ethereum': {
      price: number;
      symbol: string;
      timestamp: number;
      confidence: number;
    };
  };
}

async function fetchEthPrice(): Promise<number> {
  const response = await fetch(DEFILLAMA_API);

  if (!response.ok) {
    throw new Error('Failed to fetch ETH price');
  }

  const data: DefiLlamaResponse = await response.json();
  return data.coins['coingecko:ethereum'].price;
}

export function useEthPrice() {
  return useQuery({
    queryKey: ['eth-price'],
    queryFn: fetchEthPrice,
    refetchInterval: REFETCH_INTERVAL,
    staleTime: REFETCH_INTERVAL,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
