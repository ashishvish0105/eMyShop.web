import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  FormControl,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { startWith } from 'rxjs';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

interface SupportOrder {
  id: string;
  label: string;
  status: string;
}

interface SupportTicket {
  id: string;
  subject: string;
  updated: string;
  status: 'Open' | 'Resolved';
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ToastState {
  message: string;
}

@Component({
  selector: 'app-customer-care',
  standalone: true,
  imports: [ReactiveFormsModule, SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-care.component.html',
  styleUrl: './customer-care.component.scss'
})
export class CustomerCareComponent {
  private readonly destroyRef = inject(DestroyRef);
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly PageDetails = {
    Title: '24/7 Customer Care',
    Description: 'Priority Gold VIP Support Desk',
    badge: 'Online • Avg. wait < 2 mins'
  };

  readonly orderControl = new FormControl('ORD-88421', {
    nonNullable: true,
    validators: [Validators.required]
  });

  readonly orders = signal<SupportOrder[]>([
    {
      id: 'ORD-88421',
      label:
        'Wireless Noise-Canceling Headphones ($249.00) • On Delivery',
      status: 'On Delivery'
    },
    {
      id: 'ORD-87910',
      label:
        'Minimalist Leather Backpack ($135.00) • Delivered Oct 14',
      status: 'Delivered'
    },
    {
      id: 'ORD-87105',
      label:
        'Smart Fitness Watch Band ($39.00) • Delivered Oct 02',
      status: 'Delivered'
    }
  ]);

  readonly tickets = signal<SupportTicket[]>([
    {
      id: 'TKT-9104',
      subject: 'VIP Points inquiry',
      updated: 'Today, 10:15 AM',
      status: 'Open'
    },
    {
      id: 'TKT-9021',
      subject: 'Delivery time window change',
      updated: 'Oct 18, 2025',
      status: 'Resolved'
    }
  ]);

  readonly faqs = signal<FaqItem[]>([
    {
      question: 'Shipping & 2-Day VIP Delivery',
      answer:
        'Gold VIP Members enjoy complimentary 2-Day Express Delivery on all eligible items with no minimum spend. Orders placed before 3:00 PM local time ship the same business day.'
    },
    {
      question: '30-Day Zero Friction Returns',
      answer:
        'Return any unworn or unused item within 30 days of delivery for a full refund or instant store credit. Print a prepaid return label directly from My Orders.'
    },
    {
      question: 'Payment & Refund Timelines',
      answer:
        'Refunds are initiated as soon as your return is scanned by the carrier. Funds typically appear on your original payment method within 3–5 business days.'
    },
    {
      question: 'Size & Fit Guide',
      answer:
        'Each product page includes detailed measurements and customer fit feedback. Between sizes? We recommend sizing up for relaxed outerwear and true-to-size for footwear.'
    }
  ]);

  readonly openFaqIndex = signal(0);
  readonly toast = signal<ToastState | null>(null);

  private readonly selectedOrderId = toSignal(
    this.orderControl.valueChanges.pipe(startWith(this.orderControl.value)),
    { initialValue: this.orderControl.value }
  );

  readonly selectedOrder = computed(
    () =>
      this.orders().find((order) => order.id === this.selectedOrderId()) ??
      this.orders()[0]
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }
    });
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((openIndex) =>
      openIndex === index ? -1 : index
    );
  }

  startLiveChat(): void {
    this.showToast(
      'Starting Live Chat with a Gold VIP specialist...'
    );
  }

  requestCallback(): void {
    this.showToast(
      'Callback requested! Expect a call within 3 minutes.'
    );
  }

  createTicket(): void {
    this.showToast('Opening new support ticket form...');
  }

  quickAction(action: 'track' | 'return' | 'invoice' | 'issue'): void {
    const order = this.selectedOrder();
    const messages: Record<typeof action, string> = {
      track: `Opening tracking for #${order.id}.`,
      return: `Starting a return for #${order.id}.`,
      invoice: `Preparing invoice for #${order.id}.`,
      issue: `Opening issue report for #${order.id}.`
    };

    this.showToast(messages[action]);
  }

  private showToast(message: string): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toast.set({ message });
    this.toastTimer = setTimeout(() => this.toast.set(null), 3000);
  }
}
