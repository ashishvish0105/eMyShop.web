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
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { startWith } from 'rxjs';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

type OrderStatus = 'On Delivery' | 'Shipped';
type StepStatus = 'complete' | 'active' | 'pending';

interface TrackingStep {
  label: string;
  date: string;
  icon: string;
  status: StepStatus;
}

interface TrackingCheckpoint {
  title: string;
  description: string;
  location: string;
  active: boolean;
}

interface ShipmentItem {
  name: string;
  detail: string;
  price: string;
  image: string;
}

interface ShippingAddress {
  name: string;
  lines: string[];
  phone: string;
}

interface ActiveOrder {
  id: string;
  status: OrderStatus;
  estimatedDelivery: string;
  trackingId: string;
  steps: TrackingStep[];
  timeline: TrackingCheckpoint[];
  items: ShipmentItem[];
  shippingAddress: ShippingAddress;
  total: string;
  courierName: string;
  courierPhone: string;
  courierPhoneHref: string;
  mapImage: string;
  instructions: string;
}

interface ToastState {
  title: string;
  message: string;
}

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [ReactiveFormsModule, SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './track-order.component.html',
  styleUrl: './track-order.component.scss'
})
export class TrackOrderComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly destroyRef = inject(DestroyRef);

  readonly PageDetails = {
    Title: 'Track Active Order',
    Description: 'Follow your shipment, courier details, and delivery progress.',
    badge: 'Live Tracking'
  };
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly orders = signal<ActiveOrder[]>([
    {
      id: 'ORD-884192',
      status: 'On Delivery',
      estimatedDelivery: 'Today, by 6:00 PM',
      trackingId: 'EMY-EXP-9948210',
      courierName: 'Rahul K.',
      courierPhone: '+91 98XXX XXXXX',
      courierPhoneHref: 'tel:+919845000000',
      mapImage:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAdV21FKMQjlfqw-u__iy_9jVcQC7NWlAYuNN2AwyllMjlUGP29yOScEaM5EdfpAg2oYeJ4NRoPb7CbkLHCXp0p8SpM1p6ebVnC_TQsGC2K8DTnoq_QIBivcTDF1_PmQDU5gxy4G3StiIHciilDDFxX9rfyg1bVGvizOkyNr6q-pjZ4ZFo0JJkDr23N3cnB7vZ9xHmeI5uy_QSWi3W0ifzAl5kWOqhJ62Hzc4-yu5M',
      instructions:
        'Leave at main security gate if unavailable. Call upon arrival.',
      steps: [
        {
          label: 'Order Placed',
          date: 'Oct 24, 10:15 AM',
          icon: 'fa-solid fa-check',
          status: 'complete'
        },
        {
          label: 'Packed',
          date: 'Oct 24, 02:30 PM',
          icon: 'fa-solid fa-check',
          status: 'complete'
        },
        {
          label: 'Shipped',
          date: 'Oct 25, 08:45 AM',
          icon: 'fa-solid fa-check',
          status: 'complete'
        },
        {
          label: 'Out for Delivery',
          date: 'Today, 09:20 AM',
          icon: 'fa-solid fa-truck-fast',
          status: 'active'
        },
        {
          label: 'Delivered',
          date: 'Est. 6:00 PM',
          icon: 'fa-solid fa-house',
          status: 'pending'
        }
      ],
      timeline: [
        {
          title: 'Out for Delivery — Indiranagar Hub',
          description:
            'Package is with Rahul K. (eMyshop Express) for final delivery.',
          location: 'Today, 09:20 AM • Bengaluru, KA',
          active: true
        },
        {
          title: 'Arrived at Local Delivery Facility',
          description: 'Sorted and assigned to local delivery route.',
          location: 'Today, 06:45 AM • Bengaluru East Hub',
          active: false
        },
        {
          title: 'In Transit — Departed Regional Sortation Center',
          description: 'Shipment departed via express linehaul.',
          location: 'Oct 25, 08:45 AM • Nelamangala Facility',
          active: false
        },
        {
          title: 'Package Packed & Ready for Pickup',
          description:
            'Quality check completed and shipping label generated.',
          location: 'Oct 24, 02:30 PM • eMyshop Fulfillment Center',
          active: false
        },
        {
          title: 'Order Placed',
          description:
            'Payment confirmed via Gold VIP Priority Checkout.',
          location: 'Oct 24, 10:15 AM • Online',
          active: false
        }
      ],
      items: [
        {
          name:
            'Sony WH-1000XM5 Wireless Noise-Canceling Headphones',
          detail: 'Color: Midnight Black • Qty: 1',
          price: '₹26,990',
          image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCbbE0oK8cM8BwowxhyVinJzF8dsq1pUkDrkMYH0_BfiiYnRCpStZ6zngkftPb2oNenAF40LUBlirKg8mmhELj8WPSdIA9VJCJgvjBN4OrTt7LN9t5kKkYTgt_1XvXpU7-31bmL_L7XgfN8kPC8fMus12g8aKetJk07wH0cidi54X61msPml1M9RwAaMOzWrGmpucptMNpYEnsgkS-4bkvPXbSjr5XhBklxQYY1sKY'
        },
        {
          name: 'Anker 65W GaN II Dual-Port Fast Charger',
          detail: 'Color: Arctic White • Qty: 1',
          price: '₹3,499',
          image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD3aMdZSZrxq-ZytPcR13RCPT8oMSQ0XnMtNVPr9fgpdAuGCf6cfvDhohj54PhxY1yE3J3zt_9ect_JYunydA7-NWM4GowFZ9T8AFUgiQccNQ144nigrR5DVjk6mwkgSK-eOjx9PydQyct7HCHZ5Un5yZhjldD3BapVnFSh73BjI3AEgyFHdJbGOjrVMRtbuoIoPegMu3TpVSjFsmZ8qPW39X9cQDEgGQJfF9kPaM7ovDPQcBDM6u5MhVgPNQWHf88vRj9sQ'
        }
      ],
      shippingAddress: {
        name: 'Ashish Sharma',
        lines: [
          'Flat 402, Emerald Residency',
          '100 Feet Road, Indiranagar',
          'Bengaluru, Karnataka 560038'
        ],
        phone: '+91 98450 XXXXX'
      },
      total: '₹30,489'
    },
    {
      id: 'ORD-883904',
      status: 'Shipped',
      estimatedDelivery: 'Tomorrow, by 6:00 PM',
      trackingId: 'EMY-EXP-9937108',
      courierName: 'eMyshop Express',
      courierPhone: '+91 98XXX XXXXX',
      courierPhoneHref: 'tel:+919845000000',
      mapImage:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAdV21FKMQjlfqw-u__iy_9jVcQC7NWlAYuNN2AwyllMjlUGP29yOScEaM5EdfpAg2oYeJ4NRoPb7CbkLHCXp0p8SpM1p6ebVnC_TQsGC2K8DTnoq_QIBivcTDF1_PmQDU5gxy4G3StiIHciilDDFxX9rfyg1bVGvizOkyNr6q-pjZ4ZFo0JJkDr23N3cnB7vZ9xHmeI5uy_QSWi3W0ifzAl5kWOqhJ62Hzc4-yu5M',
      instructions: 'Call upon arrival.',
      steps: [
        {
          label: 'Order Placed',
          date: 'Oct 22, 09:12 AM',
          icon: 'fa-solid fa-check',
          status: 'complete'
        },
        {
          label: 'Packed',
          date: 'Oct 22, 01:48 PM',
          icon: 'fa-solid fa-check',
          status: 'complete'
        },
        {
          label: 'Shipped',
          date: 'Oct 23, 07:30 AM',
          icon: 'fa-solid fa-truck',
          status: 'active'
        },
        {
          label: 'Out for Delivery',
          date: 'Pending',
          icon: 'fa-solid fa-truck-fast',
          status: 'pending'
        },
        {
          label: 'Delivered',
          date: 'Est. Tomorrow',
          icon: 'fa-solid fa-house',
          status: 'pending'
        }
      ],
      timeline: [
        {
          title: 'In Transit — Departed Regional Sortation Center',
          description: 'Shipment departed via express linehaul.',
          location: 'Oct 23, 07:30 AM • Nelamangala Facility',
          active: true
        },
        {
          title: 'Package Packed & Ready for Pickup',
          description:
            'Quality check completed and shipping label generated.',
          location: 'Oct 22, 01:48 PM • eMyshop Fulfillment Center',
          active: false
        },
        {
          title: 'Order Placed',
          description:
            'Payment confirmed via Gold VIP Priority Checkout.',
          location: 'Oct 22, 09:12 AM • Online',
          active: false
        }
      ],
      items: [
        {
          name: 'Anker 65W GaN II Dual-Port Fast Charger',
          detail: 'Color: Arctic White • Qty: 1',
          price: '₹3,499',
          image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD3aMdZSZrxq-ZytPcR13RCPT8oMSQ0XnMtNVPr9fgpdAuGCf6cfvDhohj54PhxY1yE3J3zt_9ect_JYunydA7-NWM4GowFZ9T8AFUgiQccNQ144nigrR5DVjk6mwkgSK-eOjx9PydQyct7HCHZ5Un5yZhjldD3BapVnFSh73BjI3AEgyFHdJbGOjrVMRtbuoIoPegMu3TpVSjFsmZ8qPW39X9cQDEgGQJfF9kPaM7ovDPQcBDM6u5MhVgPNQWHf88vRj9sQ'
        }
      ],
      shippingAddress: {
        name: 'Ashish Sharma',
        lines: [
          'Flat 402, Emerald Residency',
          '100 Feet Road, Indiranagar',
          'Bengaluru, Karnataka 560038'
        ],
        phone: '+91 98450 XXXXX'
      },
      total: '₹3,499'
    }
  ]);

  readonly trackingForm = this.fb.group({
    orderId: this.fb.control('ORD-884192', Validators.required),
    instructions: this.fb.control(
      'Leave at main security gate if unavailable. Call upon arrival.',
      [Validators.required, Validators.maxLength(180)]
    )
  });

  private readonly selectedOrderId = toSignal(
    this.trackingForm.controls.orderId.valueChanges.pipe(
      startWith(this.trackingForm.controls.orderId.value)
    ),
    { initialValue: this.trackingForm.controls.orderId.value }
  );

  readonly selectedOrder = computed(() => {
    const orderId = this.selectedOrderId();
    return (
      this.orders().find((order) => order.id === orderId) ??
      this.orders()[0]
    );
  });

  readonly invoiceUrl = computed(() => {
    const order = this.selectedOrder();
    const invoice = [
      'eMyshop Invoice',
      `Order: #${order.id}`,
      `Tracking: ${order.trackingId}`,
      `Status: ${order.status}`,
      `Estimated delivery: ${order.estimatedDelivery}`,
      `Total: ${order.total}`
    ].join('\n');

    return `data:text/plain;charset=utf-8,${encodeURIComponent(invoice)}`;
  });

  readonly toast = signal<ToastState | null>(null);
  readonly instructionsSaved = signal(false);

  constructor() {
    this.trackingForm.controls.orderId.valueChanges.subscribe((orderId) => {
      const order = this.orders().find((item) => item.id === orderId);
      if (order) {
        this.trackingForm.controls.instructions.setValue(order.instructions);
        this.instructionsSaved.set(false);
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }
    });
  }

  saveInstructions(): void {
    const instructionsControl = this.trackingForm.controls.instructions;

    if (instructionsControl.invalid) {
      instructionsControl.markAsTouched();
      return;
    }

    const order = this.selectedOrder();
    const instructions = instructionsControl.value.trim();

    this.orders.update((orders) =>
      orders.map((item) =>
        item.id === order.id ? { ...item, instructions } : item
      )
    );

    this.instructionsSaved.set(true);
    this.showToast(
      'Instructions Saved',
      `Delivery instructions updated for #${order.id}.`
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
