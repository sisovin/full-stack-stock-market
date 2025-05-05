import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-stock-card',
  templateUrl: './stock-card.component.html',
  styleUrls: ['./stock-card.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StockCardComponent {
  @Input() symbol: string;
  @Input() price: number;
  @Input() change: number;
  @Input() name: string;

  isFavorite: boolean = false;
  isExpanded: boolean = false;

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }

  toggleView() {
    this.isExpanded = !this.isExpanded;
  }

  get changeColor() {
    return this.change >= 0 ? 'text-green-500' : 'text-red-500';
  }
}
