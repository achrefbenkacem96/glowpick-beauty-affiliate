import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

interface LegalSection { heading: string; paragraphs: string[]; }
interface LegalPage { title: string; intro: string; description: string; sections: LegalSection[]; }

const PAGES: Record<string, LegalPage> = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'How GlowPick collects, uses and protects your information.',
    description: 'GlowPick privacy policy: what data we collect, how cookies and affiliate links work, and your rights.',
    sections: [
      { heading: 'What we collect', paragraphs: [
        'When you contact us through the contact form, we store your name, email address and message so we can reply. If you subscribe to our newsletter, we store the email address you provide.',
        'Like most websites, our hosting provider may log basic technical information (such as IP address and browser type) for security and performance purposes.',
      ]},
      { heading: 'Cookies and affiliate links', paragraphs: [
        'GlowPick links to retailers through affiliate programs. When you click an affiliate link, the retailer or affiliate network may place a cookie on your device so that a purchase can be attributed to us. We do not receive your payment details; checkout always happens on the retailer\'s website.',
        'We do not sell your personal information to third parties.',
      ]},
      { heading: 'Your rights', paragraphs: [
        'You can ask us at any time to access, correct or delete the personal information we hold about you, or to unsubscribe you from our newsletter, by writing to hello@glowpick.example.',
      ]},
      { heading: 'Changes to this policy', paragraphs: [
        'We may update this policy from time to time. The latest version will always be published on this page.',
      ]},
    ],
  },
  terms: {
    title: 'Terms of Use',
    intro: 'The terms that apply when you use GlowPick.',
    description: 'GlowPick terms of use: content, prices, affiliate links and liability.',
    sections: [
      { heading: 'Content', paragraphs: [
        'GlowPick publishes beauty product recommendations, reviews and guides for information purposes. Product information, prices and availability are provided by retailers and can change at any time; always check the final price on the retailer\'s website before buying.',
        'Our content is not medical advice. If you have a skin condition or allergy, consult a qualified professional before using a product.',
      ]},
      { heading: 'Affiliate links', paragraphs: [
        'Some links on this site are affiliate links: if you buy through them, we may earn a commission at no extra cost to you. See our Affiliate Disclosure for details.',
      ]},
      { heading: 'Liability', paragraphs: [
        'We work hard to keep information accurate and up to date, but we cannot guarantee that every price, rating or product detail is error-free. GlowPick is not responsible for purchases made on third-party retailer websites.',
      ]},
      { heading: 'Intellectual property', paragraphs: [
        'The text and design of GlowPick belong to GlowPick unless stated otherwise. Product names and brands belong to their respective owners.',
      ]},
    ],
  },
  'affiliate-disclosure': {
    title: 'Affiliate Disclosure',
    intro: 'How GlowPick earns money — in plain language.',
    description: 'GlowPick affiliate disclosure: we may earn a commission on purchases made through our links, at no extra cost to you.',
    sections: [
      { heading: 'How it works', paragraphs: [
        'GlowPick is an affiliate website. When you click a "Check price" button or another product link and buy from the retailer, we may earn a small commission. The price you pay is the same as if you had gone to the retailer directly.',
      ]},
      { heading: 'Our promise', paragraphs: [
        'Commissions never decide what we recommend. Products are featured because our editors tested and liked them; ratings and reviews reflect our honest opinion, and we clearly mark affiliate links where they appear.',
      ]},
      { heading: 'Questions', paragraphs: [
        'If you have any question about how we work with retailers and brands, contact us at hello@glowpick.example.',
      ]},
    ],
  },
};

@Component({
  selector: 'app-legal',
  imports: [RouterLink],
  templateUrl: './legal.html',
  styleUrl: './legal.scss',
})
export class Legal implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  protected readonly page = signal<LegalPage>(PAGES['privacy']);

  ngOnInit(): void {
    const key = (this.route.snapshot.data['page'] as string) || 'privacy';
    const page = PAGES[key] ?? PAGES['privacy'];
    this.page.set(page);
    this.seo.update({
      title: `${page.title} | GlowPick`,
      description: page.description,
      path: `/${key}`,
    });
  }
}
