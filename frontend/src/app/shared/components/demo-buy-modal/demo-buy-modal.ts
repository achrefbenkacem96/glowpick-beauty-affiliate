import { CurrencyPipe } from '@angular/common';
import { Component, effect, ElementRef, HostListener, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AffiliateLinkService } from '../../../core/services/affiliate-link.service';

/**
 * Explains, in plain words, that GlowPick is a demo and the buy button would
 * open the retailer's page in the live version. Mounted once in the app root;
 * opened via AffiliateLinkService when a demo placeholder link is clicked.
 */
@Component({
  selector: 'app-demo-buy-modal',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './demo-buy-modal.html',
  styleUrl: './demo-buy-modal.scss',
})
export class DemoBuyModal {
  protected readonly affiliate = inject(AffiliateLinkService);
  private readonly gotItButton = viewChild<ElementRef<HTMLButtonElement>>('gotIt');

  constructor() {
    effect(() => {
      const open = this.affiliate.demoRequest() !== null;
      if (typeof document !== 'undefined') {
        document.body.style.overflow = open ? 'hidden' : '';
      }
      if (open) {
        // Move focus into the dialog once it has rendered.
        queueMicrotask(() => this.gotItButton()?.nativeElement.focus());
      }
    });
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.affiliate.closeDemo();
  }

  protected close(): void {
    this.affiliate.closeDemo();
  }
}
