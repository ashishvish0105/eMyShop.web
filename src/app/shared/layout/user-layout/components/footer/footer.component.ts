import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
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

interface FooterSocialLink {
  name: string;
  url: string;
  icon: string;
}

interface FooterTrustBenefit {
  title: string;
  description: string;
  icon: string;
}

interface FooterLegalLink {
  label: string;
  route: string;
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
  readonly socialLinks: FooterSocialLink[] = [
    { name: 'Facebook', url: 'https://facebook.com', icon: 'fa-brands fa-facebook-f' },
    { name: 'Instagram', url: 'https://instagram.com', icon: 'fa-brands fa-instagram' },
    { name: 'X', url: 'https://x.com', icon: 'fa-brands fa-x-twitter' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'fa-brands fa-linkedin-in' },
    { name: 'YouTube', url: 'https://youtube.com', icon: 'fa-brands fa-youtube' },
    { name: 'Pinterest', url: 'https://pinterest.com', icon: 'fa-brands fa-pinterest-p' },
  ];
  readonly trustBenefits: FooterTrustBenefit[] = [
    {
      title: 'Easy Shopping',
      description: 'Simple and convenient shopping experience.',
      icon: 'fa-solid fa-bag-shopping',
    },
    {
      title: 'Customer Support',
      description: "We're here whenever you need assistance.",
      icon: 'fa-solid fa-headset',
    },
    {
      title: 'Exclusive Offers',
      description: 'Discover exciting deals and special offers.',
      icon: 'fa-solid fa-tags',
    },
  ];
  readonly legalLinks: FooterLegalLink[] = [
    { label: 'Privacy Policy', route: '/privacy-policy' },
    { label: 'Terms & Conditions', route: '/terms' },
    { label: 'Refund Policy', route: '/refund-policy' },
  ];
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

  readonly activeAccordion = signal<FooterSectionId | null>(null);
  readonly newsletterFeedback = signal('');
  readonly newsletterFeedbackType = signal<FeedbackType>('success');

  toggleAccordion(section: FooterSectionId): void {
    this.activeAccordion.update((active) => active === section ? null : section);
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
    this.newsletterFeedback.set(message);
    this.newsletterFeedbackType.set(type);
  }
}
