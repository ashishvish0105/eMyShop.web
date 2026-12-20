import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

type ReturnFilter = 'all' | 'in_progress' | 'refunded' | 'cancelled';
type ReturnStatus = Exclude<ReturnFilter, 'all'>;

interface ReturnRequest {
  id: string;
  status: ReturnStatus;
  amount: string;
  productName: string;
  reason: string;
  refundMethod: string;
  statusLabel: string;
  completed: string;
  image: string;
  progress?: {
    requested: boolean;
    pickupScheduled: boolean;
    inspected: boolean;
    refunded: boolean;
  };
}

interface ToastState {
  title: string;
  message: string;
}

@Component({
  selector: 'app-return-refunds',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './return-refunds.component.html',
  styleUrl: './return-refunds.component.scss'
})
export class ReturnRefundsComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly destroyRef = inject(DestroyRef);
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly PageDetails = {
    Title: 'Returns & Refunds',
    Description: 'Manage your returns and refunds from one place.',
    badge: 'Zero Friction 30-Day Return Policy'
  };

  readonly activeFilter = signal<ReturnFilter>('all');
  readonly startReturnOpen = signal(false);
  readonly selectedReturn = signal<ReturnRequest | null>(null);
  readonly toast = signal<ToastState | null>(null);

  readonly returns = signal<ReturnRequest[]>([
    {
      id: 'RET-40291',
      status: 'in_progress',
      amount: '$210.00',
      productName: 'Pro Training HyperLift - Size 9.5',
      reason: 'Size too small',
      refundMethod: 'Refund to Original Visa •••• 4242',
      statusLabel: 'Pickup Scheduled for Tomorrow',
      completed: '',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDRqXPYAUG4f9gEoVeuM-9zHe1TcctBZf6pY65MNiTQFWGxD56QLb39StHVq8sLkgFhndGrkRI3er4Noqk5WZ3wIMOkXcvY_bAAwVD14ySsG_EHjDVUcFXGPE0Kl_cnYAVW1phRpvkDLVS2C_aTGWd1ua-qmpiOUEyVrqE6eBeoxoSPuz-w30SnXq6MHCb1DnUcO_C1EbLu_ukJP_FCwKUw0fzloMvbjmwNjuwcE7U',
      progress: {
        requested: true,
        pickupScheduled: true,
        inspected: false,
        refunded: false
      }
    },
    {
      id: 'RET-39104',
      status: 'refunded',
      amount: '$185.00',
      productName: 'AeroGlide Carbon Racer',
      reason: '',
      refundMethod: 'Credited to eMyshop Wallet',
      statusLabel: 'Refunded',
      completed: 'Completed Oct 12',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB3cfd86TXoU3i4RrlnNZFktGm19eqgnvmAU7Xe1B_VOgqji1gYFlShP9bypEb7E0A5gxQhUEwFz9nCzVZ_h7IlUuDDJrvkgP9vdT8l766XNTAiHCPwd7DCBd6hL2hGlWoJiBtmI-wGfUdTM7qMl2OXlKaptsO_CJ7CYrtqzpbEnEqleYtoftZx-BXiXpJwbnUGNdqdywPSIPLTk9l6FzP-Z-7xDaURfXgw3DtoUX4'
    },
    {
      id: 'RET-38412',
      status: 'refunded',
      amount: '$129.00',
      productName: 'Merino Seamless Hoodie - Medium',
      reason: '',
      refundMethod: 'Refunded to Visa •••• 4242',
      statusLabel: 'Refunded',
      completed: 'Completed Sep 28',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDoKOh2TuRYH_1OW12tiiOnIXx2uu9B2mWLZOJOV5GVaAzTQXSzZYdysInTmv6S01ztzDjgw1sXjBppWVo8AHG-x95G5P_S36b_26IVGID2E7FWmBXC5UCjgfgXG98dI1hagMfH9ANU155xd9zbrr6nQzSiX9pGvT7ulYnLkdHQ8L0sZJx_Z5xwJ2LQ8SDcq_1LK2mM86Y_nAWZOnaY6SJkBy5SrugOQdB-kl8q9hw'
    }
  ]);

  readonly filteredReturns = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? this.returns()
      : this.returns().filter((item) => item.status === filter);
  });

  readonly activeReturnCount = computed(
    () => this.returns().filter((item) => item.status === 'in_progress').length
  );
  readonly completedRefundCount = computed(
    () => this.returns().filter((item) => item.status === 'refunded').length
  );

  readonly returnForm = this.fb.group({
    orderId: this.fb.control('', [
      Validators.required,
      Validators.pattern(/^#?[A-Za-z0-Z0-9-]{5,20}$/)
    ]),
    itemName: this.fb.control('', [
      Validators.required,
      Validators.maxLength(100)
    ]),
    reason: this.fb.control('', [
      Validators.required,
      Validators.maxLength(180)
    ]),
    refundMethod: this.fb.control('original', Validators.required)
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }
    });
  }

  setFilter(filter: ReturnFilter): void {
    this.activeFilter.set(filter);
  }

  openStartReturn(): void {
    this.returnForm.reset({
      orderId: '',
      itemName: '',
      reason: '',
      refundMethod: 'original'
    });
    this.startReturnOpen.set(true);
  }

  closeStartReturn(): void {
    this.startReturnOpen.set(false);
  }

  submitReturn(): void {
    if (this.returnForm.invalid) {
      this.returnForm.markAllAsTouched();
      return;
    }

    const value = this.returnForm.getRawValue();
    const id = `RET-${Date.now().toString().slice(-5)}`;
    const refundMethod =
      value.refundMethod === 'wallet'
        ? 'Credited to eMyshop Wallet'
        : 'Refund to Original Payment Method';

    this.returns.update((items) => [
      {
        id,
        status: 'in_progress',
        amount: '$0.00',
        productName: value.itemName.trim(),
        reason: value.reason.trim(),
        refundMethod,
        statusLabel: 'Return Request Submitted',
        completed: '',
        image: '',
        progress: {
          requested: true,
          pickupScheduled: false,
          inspected: false,
          refunded: false
        }
      },
      ...items
    ]);

    this.startReturnOpen.set(false);
    this.activeFilter.set('all');
    this.showToast(
      'Return Started',
      `Your return request ${id} was submitted successfully.`
    );
  }

  managePickup(request: ReturnRequest): void {
    this.selectedReturn.set(request);
  }

  closePickup(): void {
    this.selectedReturn.set(null);
  }

  viewReceipt(request: ReturnRequest): void {
    this.showToast(
      'Refund Receipt',
      `${request.id} • ${request.amount} • ${request.refundMethod}`
    );
  }

  private showToast(title: string, message: string): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toast.set({ title, message });
    this.toastTimer = setTimeout(() => this.toast.set(null), 3200);
  }
}
