import { ExchangeServer, CloudProvider } from '@/types';

export const EXCHANGES: ExchangeServer[] = [
  // Binance
  {
    id: 'binance-tokyo',
    name: 'Binance Tokyo',
    exchange: 'Binance',
    location: 'Tokyo, Japan',
    coordinates: { lat: 35.6762, lon: 139.6503 },
    provider: 'AWS',
    regionCode: 'ap-northeast-1',
  },
  {
    id: 'binance-singapore',
    name: 'Binance Singapore',
    exchange: 'Binance',
    location: 'Singapore',
    coordinates: { lat: 1.3521, lon: 103.8198 },
    provider: 'AWS',
    regionCode: 'ap-southeast-1',
  },
  {
    id: 'binance-ireland',
    name: 'Binance Ireland',
    exchange: 'Binance',
    location: 'Dublin, Ireland',
    coordinates: { lat: 53.3498, lon: -6.2603 },
    provider: 'AWS',
    regionCode: 'eu-west-1',
  },
  {
    id: 'binance-virginia',
    name: 'Binance Virginia',
    exchange: 'Binance',
    location: 'Virginia, USA',
    coordinates: { lat: 39.0438, lon: -77.4874 },
    provider: 'AWS',
    regionCode: 'us-east-1',
  },
  
  // OKX
  {
    id: 'okx-singapore',
    name: 'OKX Singapore',
    exchange: 'OKX',
    location: 'Singapore',
    coordinates: { lat: 1.3521, lon: 103.8198 },
    provider: 'GCP',
    regionCode: 'asia-southeast1',
  },
  {
    id: 'okx-tokyo',
    name: 'OKX Tokyo',
    exchange: 'OKX',
    location: 'Tokyo, Japan',
    coordinates: { lat: 35.6762, lon: 139.6503 },
    provider: 'GCP',
    regionCode: 'asia-northeast1',
  },
  {
    id: 'okx-hongkong',
    name: 'OKX Hong Kong',
    exchange: 'OKX',
    location: 'Hong Kong',
    coordinates: { lat: 22.3193, lon: 114.1694 },
    provider: 'GCP',
    regionCode: 'asia-east2',
  },
  
  // Deribit
  {
    id: 'deribit-amsterdam',
    name: 'Deribit Amsterdam',
    exchange: 'Deribit',
    location: 'Amsterdam, Netherlands',
    coordinates: { lat: 52.3676, lon: 4.9041 },
    provider: 'Azure',
    regionCode: 'westeurope',
  },
  {
    id: 'deribit-london',
    name: 'Deribit London',
    exchange: 'Deribit',
    location: 'London, UK',
    coordinates: { lat: 51.5074, lon: -0.1278 },
    provider: 'Azure',
    regionCode: 'uksouth',
  },
  
  // Bybit
  {
    id: 'bybit-singapore',
    name: 'Bybit Singapore',
    exchange: 'Bybit',
    location: 'Singapore',
    coordinates: { lat: 1.3521, lon: 103.8198 },
    provider: 'AWS',
    regionCode: 'ap-southeast-1',
  },
  {
    id: 'bybit-tokyo',
    name: 'Bybit Tokyo',
    exchange: 'Bybit',
    location: 'Tokyo, Japan',
    coordinates: { lat: 35.6762, lon: 139.6503 },
    provider: 'GCP',
    regionCode: 'asia-northeast1',
  },
  {
    id: 'bybit-frankfurt',
    name: 'Bybit Frankfurt',
    exchange: 'Bybit',
    location: 'Frankfurt, Germany',
    coordinates: { lat: 50.1109, lon: 8.6821 },
    provider: 'Azure',
    regionCode: 'germanywestcentral',
  },
  {
    id: 'bybit-oregon',
    name: 'Bybit Oregon',
    exchange: 'Bybit',
    location: 'Oregon, USA',
    coordinates: { lat: 45.5152, lon: -122.6784 },
    provider: 'AWS',
    regionCode: 'us-west-2',
  },
  
  // Additional servers for better coverage
  {
    id: 'coinbase-california',
    name: 'Coinbase California',
    exchange: 'Coinbase',
    location: 'California, USA',
    coordinates: { lat: 37.7749, lon: -122.4194 },
    provider: 'GCP',
    regionCode: 'us-west1',
  },
  {
    id: 'kraken-frankfurt',
    name: 'Kraken Frankfurt',
    exchange: 'Kraken',
    location: 'Frankfurt, Germany',
    coordinates: { lat: 50.1109, lon: 8.6821 },
    provider: 'AWS',
    regionCode: 'eu-central-1',
  },
  {
    id: 'huobi-seoul',
    name: 'Huobi Seoul',
    exchange: 'Huobi',
    location: 'Seoul, South Korea',
    coordinates: { lat: 37.5665, lon: 126.9780 },
    provider: 'Azure',
    regionCode: 'koreacentral',
  },
];

export const getUniqueExchanges = (): string[] => {
  return Array.from(new Set(EXCHANGES.map(e => e.exchange)));
};

export const getExchangesByProvider = (provider: CloudProvider): ExchangeServer[] => {
  return EXCHANGES.filter(e => e.provider === provider);
};
