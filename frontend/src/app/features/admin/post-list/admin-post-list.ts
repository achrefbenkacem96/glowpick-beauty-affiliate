import { DatePipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { BlogPost } from '../../../core/models/blog-post.model';
import { BlogService } from '../../../core/services/blog.service';
import { AdminShell } from '../admin-shell/admin-shell';

@Component({
  selector: 'app-admin-post-list',
  imports: [RouterLink, DatePipe, AdminShell],
  templateUrl: './admin-post-list.html',
  styleUrl: './admin-post-list.scss',
})
export class AdminPostList implements OnInit {
  private readonly blogApi = inject(BlogService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly posts = signal<BlogPost[]>([]);
  protected readonly loading = signal(true);
  protected readonly message = signal('');
  protected readonly error = signal('');

  ngOnInit(): void {
    this.blogApi.list({ limit: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => { this.posts.set(res.data); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  protected remove(post: BlogPost): void {
    if (!confirm(`Delete the article "${post.title}"? This cannot be undone.`)) return;
    this.blogApi.delete(post._id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.posts.update((items) => items.filter((p) => p._id !== post._id));
        this.message.set(`"${post.title}" deleted.`);
        this.error.set('');
      },
      error: () => this.error.set('Delete failed. Is the backend running and are you still logged in?'),
    });
  }
}
