import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal
} from '@angular/core';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

type NotificationFilter =
  | 'all'
  | 'orders'
  | 'price-drops'
  | 'promos'
  | 'security';

type NotificationGroup = 'Today' | 'Yesterday' | 'Earlier this week';

interface NotificationItem {
  id: number;
  group: NotificationGroup;
  category: Exclude<NotificationFilter, 'all'>;
  unread: boolean;
  icon: string;
  iconClass: 'delivery' | 'price' | 'promo' | 'security';
  title: string;
  message: string;
  time: string;
  actionLabel: string;
  actionStyle: 'primary' | 'secondary';
}

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {
  readonly activeFilter = signal<NotificationFilter>('all');

  get PageDetails(): {
    Title: string;
    Description: string;
    badge: string;
  } {
    return {
      Title: 'Notifications',
      Description: 'Stay up to date with orders, offers, and account activity.',
      badge: `${this.unreadCount()} Unread`
    };
  }

  readonly notifications = signal<NotificationItem[]>([
    {
      id: 1,
      group: 'Today',
      category: 'orders',
      unread: true,
      icon: 'fa-solid fa-truck-fast',
      iconClass: 'delivery',
      title: 'Order #ORD-884192 is Out for Delivery',
      message:
        'Your package with eMyshop Express is on its way and expected to arrive today by 6:00 PM.',
      time: '25 mins ago',
      actionLabel: 'Track Order',
      actionStyle: 'primary'
    },
    {
      id: 2,
      group: 'Today',
      category: 'price-drops',
      unread: true,
      icon: 'fa-solid fa-tag',
      iconClass: 'price',
      title:
        'Price Drop Alert: eMyshop Air Flow Runner Pro dropped by $25',
      message:
        'An item on your Wishlist is now on sale for $119.00 (was $144.00). Limited stock available.',
      time: '2 hours ago',
      actionLabel: 'View in Wishlist',
      actionStyle: 'secondary'
    },
    {
      id: 3,
      group: 'Yesterday',
      category: 'promos',
      unread: true,
      icon: 'fa-solid fa-star',
      iconClass: 'promo',
      title: 'New Gold VIP Coupon Unlocked: $15 Off',
      message:
        'Use code VIPGOLD15 at checkout on orders over $75. Valid for 14 days.',
      time: 'Yesterday',
      actionLabel: 'Apply Coupon',
      actionStyle: 'secondary'
    },
    {
      id: 4,
      group: 'Earlier this week',
      category: 'security',
      unread: false,
      icon: 'fa-solid fa-user-shield',
      iconClass: 'security',
      title: 'Two-Factor Authentication Verified',
      message:
        'Your account security settings were updated from a recognized device in Bengaluru, IN.',
      time: '3 days ago',
      actionLabel: 'Review Activity',
      actionStyle: 'secondary'
    }
  ]);

  readonly unreadCount = computed(
    () => this.notifications().filter((item) => item.unread).length
  );

  readonly visibleGroups = computed(() => {
    const filter = this.activeFilter();
    const items =
      filter === 'all'
        ? this.notifications()
        : this.notifications().filter((item) => item.category === filter);

    return (['Today', 'Yesterday', 'Earlier this week'] as NotificationGroup[])
      .map((group) => ({
        name: group,
        notifications: items.filter((item) => item.group === group)
      }))
      .filter((group) => group.notifications.length > 0);
  });

  setFilter(filter: NotificationFilter): void {
    this.activeFilter.set(filter);
  }

  markAsRead(id: number): void {
    this.notifications.update((items) =>
      items.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  }

  markAllAsRead(): void {
    this.notifications.update((items) =>
      items.map((item) => ({ ...item, unread: false }))
    );
  }

  dismiss(id: number): void {
    this.notifications.update((items) =>
      items.filter((item) => item.id !== id)
    );
  }
}
