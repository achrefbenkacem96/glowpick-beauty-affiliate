import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

export type AdminSection =
  | 'dashboard' | 'products' | 'posts' | 'categories' | 'affiliate' | 'deals' | '';

/** Dark-sidebar admin shell shared by every back-office page. */
@Component({
  selector: 'app-admin-shell',
  imports: [RouterLink],
  templateUrl: './admin-shell.html',
  styleUrl: './admin-shell.scss',
})
export class AdminShell {
  readonly active = input<AdminSection>('');

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly user = this.auth.user;

  protected logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/admin/login');
  }
}
