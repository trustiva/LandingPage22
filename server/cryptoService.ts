// Cryptocurrency service for Iranian users
// Provides mock addresses for development - in production, integrate with actual crypto payment processors

interface CryptoAddress {
  address: string;
  currency: string;
  network?: string;
}

interface CryptoTransaction {
  hash: string;
  amount: number;
  currency: string;
  confirmations: number;
  status: 'pending' | 'confirmed' | 'failed';
}

// Mock crypto addresses for development
const MOCK_ADDRESSES = {
  bitcoin: [
    '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
    '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
  ],
  ethereum: [
    '0x742d35Cc6632C0532925a3b8D96E1FffE8B7FAFF',
    '0xdAC17F958D2ee523a2206206994597C13D831EC7',
    '0xA0b86a33E6441FaE4c6A69FE30fBE237D5FB3e9C',
  ],
  usdt: [
    '0x742d35Cc6632C0532925a3b8D96E1FffE8B7FAFF', // ERC-20 USDT
    'TDVaBMk3QPz3vz3mqGHg9XjdWgPB6CVNfP', // TRC-20 USDT
    '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy', // BTC-based USDT
  ],
};

export async function generateCryptoAddress(currency: string): Promise<string> {
  const normalizedCurrency = currency.toLowerCase();
  
  // In production, this would integrate with actual crypto payment processors
  // like CoinPayments, BitPay, or NOWPayments
  
  if (!MOCK_ADDRESSES[normalizedCurrency as keyof typeof MOCK_ADDRESSES]) {
    throw new Error(`Unsupported cryptocurrency: ${currency}`);
  }
  
  const addresses = MOCK_ADDRESSES[normalizedCurrency as keyof typeof MOCK_ADDRESSES];
  const randomIndex = Math.floor(Math.random() * addresses.length);
  
  console.log(`Generated ${currency} address for payment:`, addresses[randomIndex]);
  
  return addresses[randomIndex];
}

export async function verifyTransaction(
  transactionHash: string,
  currency: string,
  expectedAmount: number
): Promise<CryptoTransaction> {
  // Mock transaction verification for development
  // In production, this would query blockchain APIs or payment processor APIs
  
  console.log(`Verifying ${currency} transaction:`, transactionHash);
  
  // Simulate transaction verification delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    hash: transactionHash,
    amount: expectedAmount,
    currency: currency.toLowerCase(),
    confirmations: Math.floor(Math.random() * 10) + 1,
    status: Math.random() > 0.1 ? 'confirmed' : 'pending',
  };
}

export async function getExchangeRate(fromCurrency: string, toCurrency: string = 'CAD'): Promise<number> {
  // Mock exchange rates for development
  // In production, integrate with crypto exchange APIs like CoinGecko, CryptoCompare
  
  const mockRates: { [key: string]: number } = {
    'bitcoin-cad': 65000,
    'ethereum-cad': 3200,
    'usdt-cad': 1.35,
  };
  
  const rateKey = `${fromCurrency.toLowerCase()}-${toCurrency.toLowerCase()}`;
  const rate = mockRates[rateKey];
  
  if (!rate) {
    throw new Error(`Exchange rate not available for ${fromCurrency} to ${toCurrency}`);
  }
  
  console.log(`Exchange rate ${fromCurrency}/${toCurrency}:`, rate);
  return rate;
}

export async function calculateCryptoAmount(
  cadAmount: number,
  cryptocurrency: string
): Promise<{ amount: number; rate: number }> {
  const rate = await getExchangeRate(cryptocurrency, 'CAD');
  const cryptoAmount = cadAmount / rate;
  
  return {
    amount: parseFloat(cryptoAmount.toFixed(8)), // 8 decimal places for crypto
    rate,
  };
}

export function getCryptocurrencyInfo(currency: string): {
  name: string;
  symbol: string;
  network: string;
  confirmations: number;
  decimals: number;
} {
  const cryptoInfo = {
    bitcoin: {
      name: 'Bitcoin',
      symbol: 'BTC',
      network: 'Bitcoin',
      confirmations: 3,
      decimals: 8,
    },
    ethereum: {
      name: 'Ethereum',
      symbol: 'ETH', 
      network: 'Ethereum',
      confirmations: 12,
      decimals: 18,
    },
    usdt: {
      name: 'Tether USD',
      symbol: 'USDT',
      network: 'ERC-20/TRC-20',
      confirmations: 12,
      decimals: 6,
    },
  };
  
  return cryptoInfo[currency.toLowerCase() as keyof typeof cryptoInfo] || {
    name: currency,
    symbol: currency.toUpperCase(),
    network: 'Unknown',
    confirmations: 6,
    decimals: 8,
  };
}

export function formatCryptoAddress(address: string, length: number = 8): string {
  if (address.length <= length * 2) return address;
  
  return `${address.slice(0, length)}...${address.slice(-length)}`;
}

export function validateCryptoAddress(address: string, currency: string): boolean {
  const patterns = {
    bitcoin: /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$|^bc1[a-z0-9]{39,59}$/,
    ethereum: /^0x[a-fA-F0-9]{40}$/,
    usdt: /^0x[a-fA-F0-9]{40}$|^T[A-Za-z1-9]{33}$/,
  };
  
  const pattern = patterns[currency.toLowerCase() as keyof typeof patterns];
  return pattern ? pattern.test(address) : false;
}

// Integration guide for production deployment
export const CRYPTO_INTEGRATION_GUIDE = {
  coinpayments: {
    name: 'CoinPayments',
    url: 'https://www.coinpayments.net/',
    features: ['Multi-currency support', 'Automatic conversion', 'IPN notifications'],
    documentation: 'https://www.coinpayments.net/merchant-tools-api',
  },
  nowpayments: {
    name: 'NOWPayments',
    url: 'https://nowpayments.io/',
    features: ['150+ cryptocurrencies', 'Custody and non-custody', 'Mass payouts'],
    documentation: 'https://documenter.getpostman.com/view/7907941/S1a32n38',
  },
  bitpay: {
    name: 'BitPay',
    url: 'https://bitpay.com/',
    features: ['Bitcoin payments', 'Settlement in fiat', 'Compliance tools'],
    documentation: 'https://bitpay.com/docs',
  },
};