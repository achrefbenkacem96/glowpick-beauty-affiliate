import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'About GlowPick — How We Test & Choose Beauty Products',
      description: 'How GlowPick tests beauty products, how affiliate commissions work, and our promise: honest ratings, checked prices, clear disclosure.',
      path: '/about',
    });
  }
}
