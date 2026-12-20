import {
  policyRouteData,
  seoRouteData,
  supportRouteData,
  PolicySection,
} from './support-page.model';

const privacySections: readonly PolicySection[] = [
  {
    id: 'privacy-overview',
    title: 'Overview',
    description:
      'This policy explains what information eMyshop collects, why it is used, and the choices available to you.',
    icon: 'fa-solid fa-circle-info',
    items: [
      {
        title: 'Scope',
        description:
          'This policy applies to eMyshop account, shopping, checkout, support, and related website experiences.',
      },
    ],
  },
  {
    id: 'privacy-information',
    title: 'Information We Collect',
    description:
      'We collect information needed to operate the marketplace and provide requested services.',
    icon: 'fa-solid fa-file-lines',
    items: [
      {
        title: 'Account and profile details',
        description:
          'Name, email address, login details, profile preferences, and saved addresses.',
      },
      {
        title: 'Order and payment details',
        description:
          'Order history, delivery details, transaction references, and payment status. Sensitive payment credentials are handled by payment providers.',
      },
      {
        title: 'Device and usage data',
        description:
          'Browser type, device identifiers, IP address, pages viewed, actions taken, and approximate location.',
      },
    ],
  },
  {
    id: 'privacy-use',
    title: 'How We Use Information',
    description:
      'Information is used only where there is a legitimate reason to provide and improve eMyshop services.',
    icon: 'fa-solid fa-gears',
    items: [
      {
        title: 'Service delivery',
        description:
          'Create accounts, process purchases, arrange delivery, provide customer support, and maintain records.',
      },
      {
        title: 'Safety and improvement',
        description:
          'Prevent fraud, secure the platform, troubleshoot issues, measure performance, and improve shopping experiences.',
      },
      {
        title: 'Communications',
        description:
          'Send transactional updates and, where permitted, optional service or marketing messages.',
      },
    ],
  },
  {
    id: 'privacy-sharing',
    title: 'Sharing and Disclosure',
    description:
      'We share information with trusted parties only when it is necessary for a stated purpose.',
    icon: 'fa-solid fa-share-nodes',
    items: [
      {
        title: 'Service providers',
        description:
          'Payment processors, delivery partners, hosting providers, and support tools receive only the information needed for their role.',
      },
      {
        title: 'Legal and safety requirements',
        description:
          'Information may be disclosed when required by law or to protect users, the platform, or lawful rights.',
      },
    ],
  },
  {
    id: 'privacy-cookies',
    title: 'Cookies and Similar Technologies',
    description:
      'Cookies help keep sessions secure, remember preferences, and understand how the site is used.',
    icon: 'fa-solid fa-cookie-bite',
    items: [
      {
        title: 'Cookie controls',
        description:
          'You can control optional cookies through browser settings or the available cookie preferences.',
      },
    ],
  },
  {
    id: 'privacy-security',
    title: 'Security',
    description:
      'We use administrative, technical, and organizational safeguards designed to protect personal information.',
    icon: 'fa-solid fa-shield-halved',
    items: [
      {
        title: 'Account protection',
        description:
          'Use a strong unique password, keep sign-in details confidential, and contact support if you suspect unauthorized access.',
      },
      {
        title: 'No absolute guarantee',
        description:
          'No internet transmission or storage system can be guaranteed completely secure, so users should also protect their devices and credentials.',
      },
    ],
  },
  {
    id: 'privacy-retention',
    title: 'Data Retention',
    description:
      'Information is retained only as long as needed for the service, legal obligations, dispute resolution, and legitimate business records.',
    icon: 'fa-solid fa-clock-rotate-left',
    items: [],
  },
  {
    id: 'privacy-rights',
    title: 'Your Choices and Rights',
    description:
      'Depending on your location, you may request access, correction, deletion, restriction, or portability of your information.',
    icon: 'fa-solid fa-user-check',
    items: [
      {
        title: 'Manage preferences',
        description:
          'Update account details, communication preferences, saved addresses, and optional settings from your account.',
      },
      {
        title: 'Request assistance',
        description:
          'Contact support to ask about a privacy request or to report a concern.',
      },
    ],
  },
  {
    id: 'privacy-children',
    title: 'Children’s Privacy',
    description:
      'eMyshop is not intended for children who are not legally permitted to use the service. We do not knowingly collect personal information from such children.',
    icon: 'fa-solid fa-child-reaching',
    items: [],
  },
  {
    id: 'privacy-changes',
    title: 'Changes and Contact',
    description:
      'We may update this policy as services or legal requirements change. Material changes will be communicated through appropriate notice.',
    icon: 'fa-solid fa-envelope',
    items: [
      {
        title: 'Questions',
        description:
          'Use the Contact Us page to ask a privacy or security question.',
      },
    ],
  },
];

export const helpSupportRouteData = supportRouteData({
  seo: {
    title: 'Help Center | eMyshop',
    description: 'Search eMyshop help topics for orders, delivery, returns, account, and payment support.',
  },
  supportInfo: {
    kind: 'help',
    title: 'Help Center',
    description:
      'Search practical guidance or choose a category to find the support you need.',
    eyebrow: 'Customer help',
    icon: 'fa-solid fa-circle-question',
    searchPlaceholder: 'Search orders, returns, delivery, or account help',
    categories: [
      { id: 'orders', label: 'Orders & Delivery', icon: 'fa-solid fa-truck-fast' },
      { id: 'returns', label: 'Returns & Refunds', icon: 'fa-solid fa-arrow-rotate-left' },
      { id: 'account', label: 'Account & Payments', icon: 'fa-solid fa-user-shield' },
      { id: 'support', label: 'Contact Support', icon: 'fa-solid fa-headset' },
    ],
    items: [
      {
        id: 'track-order',
        categoryId: 'orders',
        route: '/account/track-orders',
        title: 'Track an order',
        description: 'Use Order Tracking to view carrier updates and an estimated delivery date.',
        icon: 'fa-solid fa-location-dot',
      },
      {
        id: 'delivery-delay',
        categoryId: 'orders',
        route: '/contact',
        title: 'Delivery is late',
        description: 'Check the latest tracking event first, then contact support if the estimate has passed.',
        icon: 'fa-solid fa-clock',
      },
      {
        id: 'start-return',
        categoryId: 'returns',
        route: '/returns',
        title: 'Start a return',
        description: 'Open Returns & Refunds to submit a request and follow the provided return steps.',
        icon: 'fa-solid fa-box-open',
      },
      {
        id: 'refund-status',
        categoryId: 'returns',
        route: '/returns',
        title: 'Check a refund',
        description: 'Review the return status and expected refund method from your return request.',
        icon: 'fa-solid fa-money-bill-transfer',
      },
      {
        id: 'account-security',
        categoryId: 'account',
        route: '/account/profile',
        title: 'Secure your account',
        description: 'Use a strong unique password and review account details for unfamiliar activity.',
        icon: 'fa-solid fa-lock',
      },
      {
        id: 'payment-method',
        categoryId: 'account',
        route: '/account/payment-methods',
        title: 'Payment methods',
        description: 'Manage saved payment methods and verify billing details before checkout.',
        icon: 'fa-solid fa-credit-card',
      },
      {
        id: 'contact-team',
        categoryId: 'support',
        route: '/contact',
        title: 'Contact the support team',
        description: 'Use the Contact Us page when you need personal help with a specific issue.',
        icon: 'fa-solid fa-envelope',
      },
    ],
  },
});

export const faqSupportRouteData = supportRouteData({
  seo: {
    title: 'Frequently Asked Questions | eMyshop',
    description: 'Read answers to common eMyshop questions about orders, delivery, returns, refunds, and privacy.',
  },
  supportInfo: {
    kind: 'faq',
    title: 'Frequently Asked Questions',
    description: 'Expand a question to read a concise answer.',
    eyebrow: 'Quick answers',
    icon: 'fa-solid fa-comments',
    categories: [
      { id: 'orders', label: 'Orders & Delivery', icon: 'fa-solid fa-truck-fast' },
      { id: 'returns', label: 'Returns & Refunds', icon: 'fa-solid fa-arrow-rotate-left' },
      { id: 'account', label: 'Account & Security', icon: 'fa-solid fa-user-shield' },
      { id: 'privacy', label: 'Privacy', icon: 'fa-solid fa-lock' },
    ],
    items: [
      {
        id: 'where-order',
        categoryId: 'orders',
        question: 'Where is my order?',
        answer:
          'Open Order Tracking to view the latest carrier update and estimated delivery date.',
      },
      {
        id: 'returns-work',
        categoryId: 'returns',
        question: 'How do returns work?',
        answer:
          'Start a return from the Returns & Refunds page, then follow the instructions for your item.',
      },
      {
        id: 'refund-arrive',
        categoryId: 'returns',
        question: 'When will my refund arrive?',
        answer:
          'Refunds are issued after the return is received and inspected. Timing depends on your payment provider.',
      },
      {
        id: 'change-address',
        categoryId: 'orders',
        question: 'Can I change my delivery address?',
        answer:
          'Contact support promptly. An address can only be changed before the order has shipped.',
      },
      {
        id: 'account-security',
        categoryId: 'account',
        question: 'How do I keep my account secure?',
        answer:
          'Use a strong unique password, keep sign-in details private, and report unfamiliar account activity.',
      },
      {
        id: 'privacy-data',
        categoryId: 'privacy',
        question: 'How is my information protected?',
        answer:
          'eMyshop uses safeguards for account and checkout data and shares information only for legitimate service purposes.',
      },
    ],
  },
});

export const shippingSupportRouteData = supportRouteData({
  seo: {
    title: 'Shipping Information | eMyshop',
    description: 'Review eMyshop order processing, delivery estimates, tracking, and address-change guidance.',
  },
  supportInfo: {
    kind: 'shipping',
    title: 'Shipping Information',
    description:
      'Review delivery options, order processing, and what to expect when your package is on the way.',
    eyebrow: 'Delivery details',
    icon: 'fa-solid fa-truck',
    steps: [
      {
        id: 'confirm',
        title: 'Confirm',
        description: 'Payment and order details are confirmed.',
        icon: 'fa-solid fa-circle-check',
      },
      {
        id: 'prepare',
        title: 'Prepare',
        description: 'The seller prepares and checks your items.',
        icon: 'fa-solid fa-box-open',
      },
      {
        id: 'dispatch',
        title: 'Dispatch',
        description: 'A carrier collects the package and adds tracking.',
        icon: 'fa-solid fa-truck-fast',
      },
      {
        id: 'deliver',
        title: 'Deliver',
        description: 'The carrier completes delivery at your address.',
        icon: 'fa-solid fa-house-circle-check',
      },
    ],
    items: [
      {
        id: 'processing',
        title: 'Order processing',
        description:
          'Orders are prepared after payment confirmation. Processing time can vary by seller and product.',
        icon: 'fa-solid fa-box',
      },
      {
        id: 'estimates',
        title: 'Delivery estimates',
        description:
          'Estimated delivery dates appear during checkout and in order details. Carrier delays may affect them.',
        icon: 'fa-solid fa-calendar-check',
      },
      {
        id: 'tracking',
        title: 'Tracking updates',
        description:
          'Use Order Tracking to follow your package as it moves through the carrier network.',
        icon: 'fa-solid fa-route',
      },
      {
        id: 'address',
        title: 'Address changes',
        description:
          'Contact support promptly if a delivery address needs correction before the order ships.',
        icon: 'fa-solid fa-map-location-dot',
      },
    ],
  },
});

export const privacySupportRouteData = supportRouteData({
  seo: {
    title: 'Privacy & Security | eMyshop',
    description: 'Learn how eMyshop collects, uses, protects, retains, and shares personal information.',
  },
  supportInfo: {
    kind: 'policy',
    title: 'Privacy & Security',
    description:
      'A clear overview of how eMyshop handles personal information and protects account and checkout activity.',
    eyebrow: 'Your information',
    icon: 'fa-solid fa-lock',
    sections: privacySections,
  },
});

export const privacySecurityPolicyRouteData = policyRouteData({
  seo: {
    title: 'Privacy & Security | eMyshop',
    description:
      'Learn how eMyshop collects, uses, protects, retains, and shares personal information.',
  },
  policyInfo: {
    title: 'Privacy & Security',
    description:
      'A clear overview of how eMyshop handles personal information and protects account and checkout activity.',
    eyebrow: 'Your information',
    icon: 'fa-solid fa-lock',
    sections: privacySections,
  },
});

export const contactSeoRouteData = seoRouteData({
  seo: {
    title: 'Contact Us | eMyshop',
    description: 'Contact eMyshop customer support for help with orders, delivery, returns, and account questions.',
  },
});

export const returnsSeoRouteData = seoRouteData({
  seo: {
    title: 'Returns & Refunds | eMyshop',
    description: 'Start a return, review return status, and manage refund requests with eMyshop.',
  },
});

export const privacyPolicyRouteData = policyRouteData({
  seo: {
    title: 'Privacy Policy | eMyshop',
    description: 'Read the eMyshop privacy policy for account, checkout, order, and website data.',
  },
  policyInfo: {
    title: 'Privacy Policy',
    description: 'How eMyshop collects, uses, shares, protects, and retains personal information.',
    eyebrow: 'Legal information',
    icon: 'fa-solid fa-user-shield',
    sections: privacySections,
  },
});

export const termsPolicyRouteData = policyRouteData({
  seo: {
    title: 'Terms & Conditions | eMyshop',
    description: 'Read the terms that govern access to and use of eMyshop services.',
  },
  policyInfo: {
    title: 'Terms & Conditions',
    description: 'Rules and responsibilities for using eMyshop, placing orders, and accessing account features.',
    eyebrow: 'Legal information',
    icon: 'fa-solid fa-file-contract',
    sections: [
      {
        id: 'terms-acceptance',
        title: 'Acceptance of Terms',
        description: 'Using eMyshop means you agree to these terms and all applicable laws.',
        icon: 'fa-solid fa-circle-check',
        items: [],
      },
      {
        id: 'terms-account',
        title: 'Accounts and Security',
        description: 'You are responsible for accurate account information and for protecting your sign-in details.',
        icon: 'fa-solid fa-user-lock',
        items: [],
      },
      {
        id: 'terms-orders',
        title: 'Orders and Availability',
        description: 'Orders are subject to acceptance, availability, pricing, payment, and delivery confirmation.',
        icon: 'fa-solid fa-cart-shopping',
        items: [],
      },
      {
        id: 'terms-conduct',
        title: 'Acceptable Use',
        description: 'Do not misuse the platform, interfere with services, violate law, or infringe third-party rights.',
        icon: 'fa-solid fa-ban',
        items: [],
      },
    ],
  },
});

export const refundPolicyRouteData = policyRouteData({
  seo: {
    title: 'Refund Policy | eMyshop',
    description: 'Review eMyshop refund eligibility, timing, and return requirements.',
  },
  policyInfo: {
    title: 'Refund Policy',
    description: 'Understand refund eligibility, inspection, and payment timing.',
    eyebrow: 'Returns information',
    icon: 'fa-solid fa-money-bill-transfer',
    sections: [
      {
        id: 'refund-eligibility',
        title: 'Eligibility',
        description: 'Refund eligibility depends on the item, return window, condition, and applicable seller terms.',
        icon: 'fa-solid fa-circle-check',
        items: [],
      },
      {
        id: 'refund-process',
        title: 'Refund Process',
        description: 'A return is inspected before a refund is approved and issued to the selected refund method.',
        icon: 'fa-solid fa-arrow-rotate-left',
        items: [],
      },
      {
        id: 'refund-timing',
        title: 'Timing',
        description: 'Processing and bank timelines vary. The original payment provider may need additional time.',
        icon: 'fa-solid fa-clock',
        items: [],
      },
    ],
  },
});

export const cookiePolicyRouteData = policyRouteData({
  seo: {
    title: 'Cookie Policy | eMyshop',
    description: 'Learn how eMyshop uses essential, preference, analytics, and marketing cookies.',
  },
  policyInfo: {
    title: 'Cookie Policy',
    description: 'How cookies and similar technologies support and improve eMyshop.',
    eyebrow: 'Privacy information',
    icon: 'fa-solid fa-cookie-bite',
    sections: [
      {
        id: 'cookies-essential',
        title: 'Essential Cookies',
        description: 'Required for secure sign-in, navigation, cart, checkout, and core features.',
        icon: 'fa-solid fa-shield-halved',
        items: [],
      },
      {
        id: 'cookies-preference',
        title: 'Preference Cookies',
        description: 'Remember settings such as language, region, and display preferences.',
        icon: 'fa-solid fa-sliders',
        items: [],
      },
      {
        id: 'cookies-analytics',
        title: 'Analytics Cookies',
        description: 'Help understand page performance and improve the shopping experience.',
        icon: 'fa-solid fa-chart-line',
        items: [],
      },
      {
        id: 'cookies-controls',
        title: 'Cookie Controls',
        description: 'Browser settings and available preference controls can limit optional cookies.',
        icon: 'fa-solid fa-toggle-on',
        items: [],
      },
    ],
  },
});

export const sellerPolicyRouteData = policyRouteData({
  seo: {
    title: 'Seller Policy | eMyshop',
    description: 'Read eMyshop seller responsibilities for listings, orders, fulfillment, and conduct.',
  },
  policyInfo: {
    title: 'Seller Policy',
    description: 'Standards for sellers using the eMyshop marketplace.',
    eyebrow: 'Marketplace information',
    icon: 'fa-solid fa-store',
    sections: [
      {
        id: 'seller-listings',
        title: 'Accurate Listings',
        description: 'Listings must be accurate, lawful, complete, and clearly describe price, condition, and availability.',
        icon: 'fa-solid fa-tags',
        items: [],
      },
      {
        id: 'seller-orders',
        title: 'Order Fulfillment',
        description: 'Sellers must accept, prepare, and dispatch eligible orders within the stated processing time.',
        icon: 'fa-solid fa-box',
        items: [],
      },
      {
        id: 'seller-conduct',
        title: 'Marketplace Conduct',
        description: 'Sellers must not manipulate reviews, evade fees, misuse customer data, or interfere with buyers.',
        icon: 'fa-solid fa-handshake',
        items: [],
      },
    ],
  },
});

export const cancellationPolicyRouteData = policyRouteData({
  seo: {
    title: 'Cancellation Policy | eMyshop',
    description: 'Understand when eMyshop orders can be cancelled and how cancellation refunds work.',
  },
  policyInfo: {
    title: 'Cancellation Policy',
    description: 'Order cancellation eligibility and refund handling.',
    eyebrow: 'Order information',
    icon: 'fa-solid fa-calendar-xmark',
    sections: [
      {
        id: 'cancellation-before',
        title: 'Before Dispatch',
        description: 'An order may be cancelled before processing or dispatch when the seller permits it.',
        icon: 'fa-solid fa-circle-check',
        items: [],
      },
      {
        id: 'cancellation-after',
        title: 'After Dispatch',
        description: 'A dispatched order generally follows the return process instead of cancellation.',
        icon: 'fa-solid fa-truck',
        items: [],
      },
      {
        id: 'cancellation-refund',
        title: 'Cancellation Refunds',
        description: 'Approved cancellation refunds are sent to the original payment method or applicable wallet.',
        icon: 'fa-solid fa-money-bill-transfer',
        items: [],
      },
    ],
  },
});

export const disclaimerPolicyRouteData = policyRouteData({
  seo: {
    title: 'Disclaimer | eMyshop',
    description: 'Read eMyshop disclaimers about marketplace information, third parties, and service availability.',
  },
  policyInfo: {
    title: 'Disclaimer',
    description: 'Important limitations about information, third parties, and service availability.',
    eyebrow: 'Legal information',
    icon: 'fa-solid fa-triangle-exclamation',
    sections: [
      {
        id: 'disclaimer-information',
        title: 'Information Accuracy',
        description: 'Marketplace information is provided in good faith but may change without notice.',
        icon: 'fa-solid fa-circle-info',
        items: [],
      },
      {
        id: 'disclaimer-third-party',
        title: 'Third-Party Services',
        description: 'Third-party sellers, carriers, and payment providers operate under their own terms and policies.',
        icon: 'fa-solid fa-link',
        items: [],
      },
      {
        id: 'disclaimer-availability',
        title: 'Service Availability',
        description: 'The platform may be interrupted for maintenance, security, technical, or operational reasons.',
        icon: 'fa-solid fa-server',
        items: [],
      },
    ],
  },
});
