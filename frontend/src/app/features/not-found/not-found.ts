import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section"><div class="container empty-state">
      <p class="eyebrow">404</p>
      <h1>This page lost its glow</h1>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <a class="btn btn-accent" routerLink="/">Back to homepage</a>
    </div></section>
  `,
  styles: [`h1 { font-size: clamp(2.2rem, 5vw, 3.4rem); }`],
})
export class NotFound {}
