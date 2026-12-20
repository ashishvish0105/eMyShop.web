import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BreadcumbComponent } from '../../../shared/components/breadcumb/breadcumb.component';
import { SectionTitleComponent } from '../../../shared/components/section-title/section-title.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-main-contact-us-section',
  standalone: true,
  imports: [
    BreadcumbComponent,
    SectionTitleComponent,
    ButtonComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './main-contact-us-section.component.html',
  styleUrl: './main-contact-us-section.component.scss',
})
export class MainContactUsSectionComponent {
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.maxLength(1000)]],
  });
  readonly submissionStatus = signal('');

  submitContact(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.submissionStatus.set('Please complete all required fields.');
      return;
    }

    const value = this.contactForm.getRawValue();
    const subject = encodeURIComponent(`eMyshop support request from ${value.name}`);
    const body = encodeURIComponent(
      `Name: ${value.name}\nEmail: ${value.email}\n\n${value.message}`,
    );

    this.submissionStatus.set('Opening your email application...');
    globalThis.location.href =
      `mailto:support@emyshop.com?subject=${subject}&body=${body}`;
  }
}
