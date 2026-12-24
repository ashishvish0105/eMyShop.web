import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { SnackbarService } from '../../../../shared/services/snackbar.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly snackbarService = inject(SnackbarService);

  readonly twoFactorEnabled = signal(false);
  readonly showDeleteConfirmation = signal(false);

  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  readonly passwordForm = this.fb.group(
    {
      current: ['', Validators.required],
      new: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
          )
        ]
      ],
      confirm: ['', Validators.required]
    },
    { validators: this.passwordMatchValidator }
  );

  get passwordStrength(): 'Not entered' | 'Weak' | 'Medium' | 'Strong' {
    const password = this.passwordForm.get('new')?.value || '';

    if (!password) {
      return 'Not entered';
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score === 5) return 'Strong';
    if (score >= 3) return 'Medium';

    return 'Weak';
  }

  get passwordStrengthPercent(): number {
    switch (this.passwordStrength) {
      case 'Strong':
        return 100;
      case 'Medium':
        return 60;
      case 'Weak':
        return 30;
      default:
        return 0;
    }
  }

  get passwordStrengthClass(): string {
    switch (this.passwordStrength) {
      case 'Strong':
        return 'bg-success';
      case 'Medium':
        return 'bg-warning';
      case 'Weak':
        return 'bg-danger';
      default:
        return '';
    }
  }

  updatePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();

      this.snackbarService.success(
        this.passwordForm.hasError('passwordMismatch')
          ? 'New password and confirmation do not match.'
          : 'Please enter valid password details.'
      );
      return;
    }

    this.passwordForm.reset();
    this.showCurrentPassword = false;
    this.showNewPassword = false;
    this.showConfirmPassword = false;

    this.snackbarService.success(
      'Password update request is ready to submit.'
    );
  }

  toggleTwoFactor(): void {
    this.twoFactorEnabled.update((enabled) => !enabled);
    this.snackbarService.success(
      this.twoFactorEnabled()
        ? '2FA enabled in this demo.'
        : '2FA disabled in this demo.'
    );
  }

  requestAccountDeletion(): void {
    this.showDeleteConfirmation.set(false);
    this.snackbarService.success(
      'Account deletion request has not been submitted to a server yet.'
    );
  }

  private passwordMatchValidator(
    form: AbstractControl
  ): ValidationErrors | null {
    const password = form.get('new')?.value;
    const confirm = form.get('confirm')?.value;

    if (!confirm) {
      return null;
    }

    return password === confirm
      ? null
      : { passwordMismatch: true };
  }
}
