import { Component, input, output, inject, computed } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface PaymentMethodOption {
  id: 'cash' | 'card' | 'upi' | 'wallet';
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-payment-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment-settings.component.html',
  styleUrl: './payment-settings.component.scss'
})
export class PaymentSettingsComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = input<FormGroup>(this.fb.group({}));
  readonly save = output<any>();

  readonly paymentMethods: PaymentMethodOption[] = [
    { id: 'cash', title: 'Cash', subtitle: 'In-store', description: 'Accept cash payments at the counter.', icon: 'fa-solid fa-money-bill-wave' },
    { id: 'card', title: 'Debit / Credit Card', subtitle: 'Online & in-store', description: 'Accept secure card payments at checkout.', icon: 'fa-solid fa-credit-card' },
    { id: 'upi', title: 'UPI', subtitle: 'Popular in India', description: 'Accept instant UPI payments using a QR or payment link.', icon: 'fa-solid fa-mobile-screen-button' },
    { id: 'wallet', title: 'Digital Wallet', subtitle: 'Online wallet', description: 'Accept supported customer digital wallets.', icon: 'fa-solid fa-wallet' }
  ];

  readonly currencyOptions = [
    { value: 'INR', label: 'INR (₹) - Indian Rupee' },
    { value: 'USD', label: 'USD ($) - US Dollar' },
    { value: 'EUR', label: 'EUR (€) - Euro' },
    { value: 'GBP', label: 'GBP (£) - British Pound' }
  ];

  readonly paymentCount = computed(() => {
    return this.paymentMethods.filter(method =>
      this.form().controls[method.id as keyof FormGroup]?.value === true
    ).length;
  });

  readonly activePaymentMethods = computed(() => {
    return this.paymentMethods.filter(method =>
      this.form().controls[method.id as keyof FormGroup]?.value === true
    );
  });

  readonly enabledPaymentTitles = computed(() => {
    return this.activePaymentMethods().map(method => method.title).join(', ');
  });

  onSave(): void {
    if (this.paymentCount() === 0) {
      alert('Please enable at least one payment method.');
      return;
    }

    const paymentData = {
      ...this.form().getRawValue(),
      enabledMethods: this.activePaymentMethods().map(method => method.id)
    };

    // TODO: Replace with actual API call when backend is ready
    // API Endpoint: PUT Store/UpdatePaymentSettings
    // Body: { storeId, paymentSettings: paymentData }
    // this.http.put(`${environment.BaseUrl}Store/UpdatePaymentSettings`, { storeId, paymentSettings: paymentData }).subscribe(...)
    console.log('Saving payment settings:', paymentData);

    this.save.emit(paymentData);
  }
}
