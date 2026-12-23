import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { AffiliateLinkService, isDemoAffiliateUrl } from '../../../core/services/affiliate-link.service';

/**
 * The one buy CTA used everywhere (cards, product detail, reviews).
 * Real affiliate link → normal external link to the retailer.
 * Demo placeholder link → opens the "This is a demo store" modal instead of
 * sending visitors to example.com.
 */
@Component({
  selector: 'app-buy-button',
  template: `
    @if (isDemo()) {
      <button type="button" [class]="buttonClass()" (click)="openDemo($event)">{{ label() }}</button>
    } @else {
      <a [class]="buttonClass()" [href]="product().affiliateUrl" target="_blank"
         rel="sponsored nofollow noopener" (click)="$event.stopPropagation()">{{ label() }}</a>
    }
  `,
  styles: [`:host { display: contents; }`],
})
export class BuyButton {
  readonly product = input.required<Product>();
  /** Visible button text. An input, not ng-content: two conditional projection slots leave one branch empty. */
  readonly label = input('Check price & buy \u2197');
  /** CSS classes for the rendered link/button (site .btn variants, .save, …). */
  readonly buttonClass = input('btn btn-accent');
  /** Set on cards so the demo modal can offer "View product". */
  readonly fromCard = input(false);

  private readonly affiliate = inject(AffiliateLinkService);

  protected readonly isDemo = computed(() => isDemoAffiliateUrl(this.product().affiliateUrl));

  protected openDemo(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.affiliate.openDemo(this.product(), this.fromCard());
  }
}
