import { Component, signal, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

interface Order {
  id: string;
  date: string;
  items: number;
  amount: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  delivery: string;
}

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    CommonModule,
    CurrencyPipe,
    SectionTitleComponent
],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {
  PageDetails = {
    Title: 'Order History',
    Description: 'Track real-time courier movement, manage product exchanges, request VAT invoices, or re-order your favorite shoe sizes.',
    badge: '28 Purchases | 3 Active Orders'
  };
  readonly totalPurchases = signal(28);
  readonly activeOrders = signal(3);

  readonly searchTerm = signal('');
  readonly selectedStatus = signal('All');

  readonly supportOpen = signal(false);
  readonly selectedOrder = signal<Order | null>(null);

  readonly orders = signal<Order[]>([
    {
      id: 'EMY10241',
      date: '12 Dec 2026',
      items: 2,
      amount: 3499,
      status: 'Processing',
      delivery: 'Preparing for dispatch'
    },
    {
      id: 'EMY10240',
      date: '10 Dec 2026',
      items: 1,
      amount: 2199,
      status: 'Shipped',
      delivery: 'On the way'
    },
    {
      id: 'EMY10239',
      date: '05 Dec 2026',
      items: 3,
      amount: 5899,
      status: 'Delivered',
      delivery: 'Successfully delivered'
    },
    {
      id: 'EMY10238',
      date: '01 Dec 2026',
      items: 1,
      amount: 1499,
      status: 'Delivered',
      delivery: 'Successfully delivered'
    },
    {
      id: 'EMY10237',
      date: '28 Nov 2026',
      items: 2,
      amount: 2799,
      status: 'Cancelled',
      delivery: 'Order cancelled'
    }
  ]);

  readonly filteredOrders = computed(() => {

    const search = this.searchTerm().trim().toLowerCase();
    const status = this.selectedStatus();

    return this.orders().filter(order => {

      const matchesSearch =
        order.id.toLowerCase().includes(search) ||
        order.status.toLowerCase().includes(search);

      const matchesStatus =
        status === 'All' || order.status === status;

      return matchesSearch && matchesStatus;

    });

  });

  updateSearch(event: Event): void {

    const value = (event.target as HTMLInputElement).value;

    this.searchTerm.set(value);

  }

  updateStatus(event: Event): void {

    const value = (event.target as HTMLSelectElement).value;

    this.selectedStatus.set(value);

  }

  viewOrder(order: Order): void {

    this.selectedOrder.set(order);

  }

  closeOrder(): void {

    this.selectedOrder.set(null);

  }

  openSupport(): void {

    this.supportOpen.set(true);

  }

  closeSupport(): void {

    this.supportOpen.set(false);

  }

  reorder(order: Order): void {

    console.info('Reorder requested:', order.id);

    // Connect your cart/reorder API here.

  }

  exportCsv(): void {

    const headers = [
      'Order ID',
      'Date',
      'Items',
      'Amount',
      'Status',
      'Delivery'
    ];

    const rows = this.orders().map(order => [
      order.id,
      order.date,
      order.items,
      order.amount,
      order.status,
      order.delivery
    ]);

    const csv = [
      headers,
      ...rows
    ].map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(',')
    ).join('\r\n');

    const blob = new Blob(
      ['\uFEFF' + csv],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = 'emyshop-order-history.csv';

    link.click();

    URL.revokeObjectURL(url);

  }

}
