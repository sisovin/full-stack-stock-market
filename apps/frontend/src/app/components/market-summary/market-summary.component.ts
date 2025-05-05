import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Chart } from 'chart.js';
import { MarketDataService } from '../../services/market-data.service';

@Component({
  selector: 'app-market-summary',
  templateUrl: './market-summary.component.html',
  styleUrls: ['./market-summary.component.css'],
  standalone: true,
  imports: [HttpClientModule]
})
export class MarketSummaryComponent implements OnInit {
  marketIndices: any[] = [];
  selectedTimePeriod: string = '1d';
  chart: any;

  constructor(private marketDataService: MarketDataService) {}

  ngOnInit(): void {
    this.fetchMarketIndices();
    this.initializeChart();
  }

  fetchMarketIndices(): void {
    this.marketDataService.getMarketIndices().subscribe(data => {
      this.marketIndices = data;
    });
  }

  initializeChart(): void {
    this.chart = new Chart('chart', {
      type: 'line',
      data: {
        labels: [],
        datasets: []
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  onTimePeriodChange(event: any): void {
    this.selectedTimePeriod = event.target.value;
    this.updateChart();
  }

  updateChart(): void {
    this.marketDataService.getHistoricalData(this.selectedTimePeriod).subscribe(data => {
      this.chart.data.labels = data.map(d => d.date);
      this.chart.data.datasets = [{
        label: 'Price',
        data: data.map(d => d.price),
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        fill: false
      }];
      this.chart.update();
    });
  }
}
