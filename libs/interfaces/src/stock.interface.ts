export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  currentPrice: number;
  dailyChange: number;
  dailyChangePercent: number;
  marketCap: number;
  volume: number;
  peRatio: number;
  week52High: number;
  week52Low: number;
}
