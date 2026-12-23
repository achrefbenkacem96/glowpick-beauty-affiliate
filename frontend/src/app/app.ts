import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { DemoBuyModal } from './shared/components/demo-buy-modal/demo-buy-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, DemoBuyModal],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  /** Admin has its own sidebar shell — no public header/footer there. */
  protected readonly isAdmin = signal(this.isAdminUrl(this.router.url));

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.isAdmin.set(this.isAdminUrl(e.urlAfterRedirects)));
  }

  private isAdminUrl(url: string): boolean {
    return url === '/admin' || url.startsWith('/admin/') || url.startsWith('/admin?');
  }
}
