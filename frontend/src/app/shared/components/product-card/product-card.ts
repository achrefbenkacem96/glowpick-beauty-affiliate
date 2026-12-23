import { CurrencyPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categoryName, Product } from '../../../core/models/product.model';
import { BuyButton } from '../buy-button/buy-button';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, CurrencyPipe, BuyButton],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  readonly product = input.required<Product>();

  protected readonly category = computed(() => categoryName(this.product()));
  protected readonly discount = computed(() => {
    const p = this.product();
    if (!p.compareAtPrice || p.compareAtPrice <= p.price) return null;
    return Math.round((1 - p.price / p.compareAtPrice) * 100);
  });
  protected readonly stars = computed(() => {
    const full = Math.round(this.product().rating);
    return '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
  });
}
