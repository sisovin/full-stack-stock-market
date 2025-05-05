import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MarketIndex } from '@libs/interfaces/src/market-index.interface';
import { HistoricalData } from '@libs/interfaces/src/historical-data.interface';

@Injectable({
  providedIn: 'root'
})
export class MarketDataService {

  private baseUrl = '/api/market-data';

  constructor(private http: HttpClient) {}

  getMarketIndices(): Observable<MarketIndex[]> {
    return this.http.get<MarketIndex[]>(`${this.baseUrl}/indices`);
  }

  getHistoricalData(timePeriod: string): Observable<HistoricalData[]> {
    return this.http.get<HistoricalData[]>(`${this.baseUrl}/historical?period=${timePeriod}`);
  }
}
