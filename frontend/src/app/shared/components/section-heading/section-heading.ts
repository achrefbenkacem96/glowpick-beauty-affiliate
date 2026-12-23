import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-section-heading',
  imports: [RouterLink],
  template: `
    <div class="heading">
      <div>
        @if (eyebrow()) { <p class="eyebrow">{{ eyebrow() }}</p> }
        <h2>{{ title() }}</h2>
        @if (subtitle()) { <p class="lead">{{ subtitle() }}</p> }
      </div>
      @if (link() && linkText()) {
        <a class="view-all" [routerLink]="link()">{{ linkText() }} →</a>
      }
    </div>
  `,
  styles: [`
    .heading { margin-bottom: 2.5rem; display: flex; align-items: flex-end;
      justify-content: space-between; gap: 1.5rem; flex-wrap: wrap; }
    h2 { font-size: clamp(1.9rem, 4vw, 2.7rem); }
    .view-all { font-weight: 700; color: var(--blush-dark); white-space: nowrap; padding-bottom: 0.4rem; }
    .view-all:hover { text-decoration: underline; text-underline-offset: 3px; }
  `],
})
export class SectionHeading {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly subtitle = input('');
  /** Optional "View all →" target, e.g. link="/products" linkText="View all products". */
  readonly link = input('');
  readonly linkText = input('');
}
