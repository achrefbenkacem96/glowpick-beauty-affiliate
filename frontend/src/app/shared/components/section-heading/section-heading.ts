import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <div class="heading">
      @if (eyebrow()) { <p class="eyebrow">{{ eyebrow() }}</p> }
      <h2>{{ title() }}</h2>
      @if (subtitle()) { <p class="lead">{{ subtitle() }}</p> }
    </div>
  `,
  styles: [`.heading { margin-bottom: 2.5rem; } h2 { font-size: clamp(1.9rem, 4vw, 2.7rem); }`],
})
export class SectionHeading {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly subtitle = input('');
}
