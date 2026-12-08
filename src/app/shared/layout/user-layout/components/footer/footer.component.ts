import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type FooterSectionId = 'explore' | 'account' | 'support';
type FooterTagTone = 'pink' | 'amber' | 'green' | 'muted';
type FeedbackType = 'success' | 'error';

interface FooterLink {
  label: string;
  route: string;
  badge?: string;
  badgeTone?: FooterTagTone;
  highlight?: boolean;
}

interface FooterSection {
  id: FooterSectionId;
  title: string;
  links: FooterLink[];
  chevron?: boolean;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
  readonly navigationSections: FooterSection[] = [
    {
      id: 'explore',
      title: 'Explore eMyshop',
      links: [
        { label: 'Home', route: '/' },
        { label: 'All Products', route: '/products' },
        { label: 'New Arrivals', route: '/new-arrivals', badge: 'Fresh', badgeTone: 'pink', highlight: true },
        { label: 'News Feed', route: '/news' },
        { label: 'Special Offers', route: '/offers', badge: 'Deals', badgeTone: 'amber' },
        { label: 'Trending Products', route: '/trending' },
      ],
    },
    {
      id: 'account',
      title: 'My Account',
      chevron: true,
      links: [
        { label: 'My Profile', route: '/account/profile' },
        { label: 'My Orders', route: '/account/orders', badge: '3 Active', badgeTone: 'green' },
        { label: 'My Wishlist', route: '/account/wishlist', badge: '12', badgeTone: 'muted' },
        { label: 'Shopping Cart', route: '/account/cart' },
        { label: 'Order Tracking', route: '/account/track-orders' },
        { label: 'Saved Addresses', route: '/account/addresses' },
      ],
    },
    {
      id: 'support',
      title: 'Customer Support',
      chevron: true,
      links: [
        { label: 'Contact Us', route: '/contact' },
        { label: 'Help Center', route: '/help' },
        { label: 'FAQs', route: '/faqs' },
        { label: 'Shipping Information', route: '/shipping' },
        { label: 'Returns & Refunds', route: '/returns' },
        { label: 'Privacy & Security', route: '/privacy' },
      ],
    },
  ];

  activeAccordion: FooterSectionId | null = null;
  newsletterFeedback = '';
  newsletterFeedbackType: FeedbackType = 'success';

  toggleAccordion(section: FooterSectionId): void {
    this.activeAccordion = this.activeAccordion === section ? null : section;
  }

  onNewsletterSubmit(event: Event, email: string): void {
    event.preventDefault();
    const normalizedEmail = email.trim();
    const isValidEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

    if (!isValidEmail) {
      this.setFeedback('Please enter a valid email address.', 'error');
      return;
    }

    // TODO: Integrate newsletter subscription API here.
    this.setFeedback('Thank you for subscribing to eMyshop!', 'success');
  }

  private setFeedback(message: string, type: FeedbackType): void {
    this.newsletterFeedback = message;
    this.newsletterFeedbackType = type;
  }
}
