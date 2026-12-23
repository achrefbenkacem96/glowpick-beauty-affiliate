import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

export interface DemoBuyRequest {
  product: Product;
  /** True when clicked from a card, so the modal can offer "View product". */
  fromCard: boolean;
}

/**
 * True when an affiliate URL is still a demo placeholder rather than a real
 * retailer link: empty, "#", unparseable, or on an example.* / *.example host.
 * As soon as a real link is pasted in the admin panel this returns false and
 * buy buttons behave as normal external affiliate links — no code change.
 */
export function isDemoAffiliateUrl(url: string | null | undefined): boolean {
  const value = (url ?? '').trim();
  if (!value || value === '#') return true;
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return true;
  }
  const host = parsed.hostname.toLowerCase();
  return (
    host === 'example.com' ||
    host === 'example.org' ||
    host === 'example.net' ||
    host.endsWith('.example.com') ||
    host.endsWith('.example.org') ||
    host.endsWith('.example.net') ||
    host.endsWith('.example') ||
    host === 'localhost' ||
    host === '127.0.0.1'
  );
}

/** Holds the demo-buy modal state; the modal itself lives in the app root. */
@Injectable({ providedIn: 'root' })
export class AffiliateLinkService {
  readonly demoRequest = signal<DemoBuyRequest | null>(null);

  openDemo(product: Product, fromCard = false): void {
    this.demoRequest.set({ product, fromCard });
  }

  closeDemo(): void {
    this.demoRequest.set(null);
  }
}
