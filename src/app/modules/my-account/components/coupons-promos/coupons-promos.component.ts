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
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

type CouponFilter = 'available' | 'vip' | 'expiring' | 'used';

interface Coupon {
  id: number;
  code: string;
  category: CouponFilter[];
  badge: string;
  badgeClass: 'secondary' | 'primary' | 'tertiary' | 'muted';
  title: string;
  description: string;
  terms: string;
  label: string;
  newCoupon: boolean;
  vipExclusive: boolean;
  expiringSoon: boolean;
  used: boolean;
}

interface ToastState {
  title: string;
  message: string;
}

@Component({
  selector: 'app-coupons-promos',
  standalone: true,
  imports: [ReactiveFormsModule, SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './coupons-promos.component.html',
  styleUrl: './coupons-promos.component.scss'
})
export class CouponsPromosComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly destroyRef = inject(DestroyRef);
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly PageDetails = {
    Title: 'Coupons & Promos',
    Description: 'Apply eligible codes at checkout or directly to your cart.',
    badge: '2 New!'
  };

  readonly activeFilter = signal<CouponFilter>('available');
  readonly copiedCode = signal<string | null>(null);
  readonly toast = signal<ToastState | null>(null);
  readonly redeemFeedback = signal<{
    message: string;
    success: boolean;
  } | null>(null);

  readonly coupons = signal<Coupon[]>([
    {
      id: 1,
      code: 'VIPGOLD15',
      category: ['available', 'vip'],
      badge: '$15 OFF',
      badgeClass: 'secondary',
      title: 'Gold VIP Summer Voucher',
      description:
        'Unlocked at 500 VIP points. Valid on all apparel, footwear, and accessories.',
      terms: 'Min. spend $60 • Valid until Aug 31, 2025',
      label: 'VIP Exclusive',
      newCoupon: true,
      vipExclusive: true,
      expiringSoon: false,
      used: false
    },
    {
      id: 2,
      code: 'SUMMER20',
      category: ['available'],
      badge: '20% OFF',
      badgeClass: 'primary',
      title: 'Summer Seasonal Refresh',
      description:
        'Save 20% on new arrivals and seasonal essentials. Max discount $50.',
      terms: 'Min. spend $80 • Valid until Jul 31, 2025',
      label: 'Sitewide',
      newCoupon: true,
      vipExclusive: false,
      expiringSoon: false,
      used: false
    },
    {
      id: 3,
      code: 'FREESHIP',
      category: ['available', 'vip'],
      badge: 'FREE EXPRESS',
      badgeClass: 'tertiary',
      title: 'Complimentary Express Delivery',
      description:
        'Get next-day express shipping at no extra cost on eligible orders.',
      terms: 'Min. spend $75 • Valid until Sep 15, 2025',
      label: 'VIP Exclusive',
      newCoupon: false,
      vipExclusive: true,
      expiringSoon: false,
      used: false
    },
    {
      id: 4,
      code: 'RUNNER30',
      category: ['available', 'expiring'],
      badge: 'FLAT $30 OFF',
      badgeClass: 'primary',
      title: 'Activewear & Running Gear',
      description:
        'Valid on performance footwear, running apparel, and smart fitness trackers.',
      terms: 'Min. spend $120 • Expires in 2 days',
      label: 'Expiring Soon',
      newCoupon: false,
      vipExclusive: false,
      expiringSoon: true,
      used: false
    },
    {
      id: 5,
      code: 'WEEKEND10',
      category: ['available'],
      badge: '10% OFF',
      badgeClass: 'primary',
      title: 'Weekend Tech & Audio',
      description:
        'Enjoy 10% off wireless headphones, speakers, and desk accessories.',
      terms: 'Min. spend $50 • Valid until Aug 15, 2025',
      label: 'Electronics',
      newCoupon: false,
      vipExclusive: false,
      expiringSoon: false,
      used: false
    },
    {
      id: 6,
      code: 'SPRING25',
      category: ['used'],
      badge: '$25 OFF',
      badgeClass: 'muted',
      title: 'Spring Wardrobe Bonus',
      description:
        'Used on Order #EMY-88412 on May 14, 2025.',
      terms: 'Expired',
      label: 'Redeemed',
      newCoupon: false,
      vipExclusive: false,
      expiringSoon: false,
      used: true
    }
  ]);

  readonly redeemForm = this.fb.group({
    promoCode: this.fb.control('', [
      Validators.required,
      Validators.maxLength(20)
    ])
  });

  readonly filteredCoupons = computed(() => {
    const filter = this.activeFilter();
    return this.coupons().filter((coupon) =>
      coupon.category.includes(filter)
    );
  });

  readonly availableCount = computed(
    () =>
      this.coupons().filter((coupon) =>
        coupon.category.includes('available')
      ).length
  );
  readonly vipCount = computed(
    () =>
      this.coupons().filter((coupon) =>
        coupon.category.includes('vip')
      ).length
  );
  readonly expiringCount = computed(
    () =>
      this.coupons().filter((coupon) =>
        coupon.category.includes('expiring')
      ).length
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }
    });
  }

  setFilter(filter: CouponFilter): void {
    this.activeFilter.set(filter);
  }

  redeemPromo(): void {
    const control = this.redeemForm.controls.promoCode;

    if (control.invalid) {
      control.markAsTouched();
      this.redeemFeedback.set({
        message: 'Please enter a promo code to redeem.',
        success: false
      });
      return;
    }

    const code = control.value.trim().toUpperCase();
    this.redeemFeedback.set({
      message: `Promo code "${code}" has been validated and added to your account.`,
      success: true
    });
    control.reset();
  }

  async copyCode(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copiedCode.set(code);
      this.showToast(
        'Code Copied',
        `${code} was copied to your clipboard.`
      );
      setTimeout(() => this.copiedCode.set(null), 1800);
    } catch {
      this.showToast(
        'Copy Failed',
        'Clipboard access was unavailable. Copy the code manually.',
        false
      );
    }
  }

  applyCoupon(code: string): void {
    this.showToast(
      'Coupon Ready',
      `${code} is ready to apply to your cart.`
    );
  }

  private showToast(
    title: string,
    message: string,
    success = true
  ): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toast.set({ title, message });
    this.toastTimer = setTimeout(() => this.toast.set(null), 3200);
  }
}
