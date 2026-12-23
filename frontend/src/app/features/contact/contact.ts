import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  constructor() {
    inject(SeoService).update({
      title: 'Contact GlowPick — Talk to the Editors',
      description: 'Questions about a product, a broken affiliate link, or a brand partnership? Contact the GlowPick editors.',
      path: '/contact',
    });
  }

  private readonly fb = inject(FormBuilder);
  private readonly contactApi = inject(ContactService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly sending = signal(false);
  protected readonly sent = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['Product question', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.sending.set(true);
    this.error.set('');
    this.contactApi.send(this.form.getRawValue()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => { this.sending.set(false); this.sent.set(true); this.form.reset({ subject: 'Product question' }); },
      error: () => {
        this.sending.set(false);
        this.error.set('We could not send your message. Please check the API is running, or email us directly.');
      },
    });
  }
}
