import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DestroyRef, inject } from '@angular/core';
import { timer } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type Product = {
  id: string; name: string; category: string; tab: string; price: number; mrp: number;
  discount: number; rating: number; reviews: number; sold: string; store: string;
  distance: string; img: string; badge: string; isNew: boolean;
  stores: { name: string; price: number; dist: string }[];
};
type CartItem = { id: string; qty: number };
type ActiveModal = 'cart' | 'wishlist' | 'quickView' | 'store' | 'service' | 'location' | 'seller' | 'mobileMenu';


@Component({
  selector: 'app-modern-landing-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './modern-landing-page.component.html',
  styleUrl: './modern-landing-page.component.scss'
})
export class ModernLandingPageComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);

  readonly categories = [
    { id: 'electronics', title: 'Electronics & Mobiles', subtitle: 'TECH & DEVICES', desc: 'Smartphones, laptops, audio gear, and express local repair shops.', icon: 'fa-solid fa-laptop', popular: true },
    { id: 'fashion', title: 'Fashion & Clothing', subtitle: 'STYLE & APPAREL', desc: 'Boutiques, ethnic wear, footwear, bags, and everyday essentials.', icon: 'fa-solid fa-shirt', popular: true },
    { id: 'groceries', title: 'Groceries & Kirana', subtitle: 'DAILY ESSENTIALS', desc: 'Fresh produce, staples, dairy, and 30-minute neighborhood delivery.', icon: 'fa-solid fa-basket-shopping', popular: true },
    { id: 'beauty', title: 'Beauty & Cosmetics', subtitle: 'SKINCARE & SALON', desc: 'Skincare, grooming kits, organic cosmetics, and salon studios.', icon: 'fa-solid fa-wand-magic-sparkles', popular: true },
    { id: 'restaurants', title: 'Food & Restaurants', subtitle: 'FRESH & HOT', desc: 'Local cafes, bakeries, tiffin kitchens, and street-food favorites.', icon: 'fa-solid fa-utensils', popular: true },
    { id: 'home', title: 'Furniture & Home Decor', subtitle: 'HOME & LIVING', desc: 'Cookware, lighting, furnishings, and handcrafted decor.', icon: 'fa-solid fa-couch', popular: false },
    { id: 'sports', title: 'Sports & Outdoors', subtitle: 'FITNESS & GEAR', desc: 'Running shoes, cycles, yoga mats, and activewear.', icon: 'fa-solid fa-dumbbell', popular: false },
    { id: 'services', title: 'Home & Repair Services', subtitle: 'ON-DEMAND PROS', desc: 'AC servicing, plumbing, deep cleaning, and appliance repair.', icon: 'fa-solid fa-screwdriver-wrench', popular: true },
    { id: 'pharmacy', title: 'Pharmacy & Wellness', subtitle: 'HEALTHCARE', desc: '24/7 neighborhood chemists, supplements, and wellness care.', icon: 'fa-solid fa-kit-medical', popular: false },
    { id: 'books', title: 'Books & Stationery', subtitle: 'STUDY & OFFICE', desc: 'Textbooks, art supplies, planners, and print-on-demand.', icon: 'fa-solid fa-book-open', popular: false },
    { id: 'pets', title: 'Pet Care & Supplies', subtitle: 'PAWS & TREATS', desc: 'Pet food, grooming studios, toys, and vet clinics nearby.', icon: 'fa-solid fa-paw', popular: false },
    { id: 'jewelry', title: 'Jewelry & Watches', subtitle: 'FINE & FASHION', desc: 'Smartwatches, silver jewelry, and local watchmakers.', icon: 'fa-solid fa-gem', popular: false }
  ];

  readonly products: Product[] = [
    { id: 'p1', name: 'Sony WH-CH720N Wireless Headphones', category: 'Electronics', tab: 'Electronics', price: 7990, mrp: 14990, discount: 47, rating: 4.8, reviews: 342, sold: '1.2k+ sold nearby', store: 'Croma Indiranagar', distance: '0.8 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBGlVvAvbCdLdoesbziDmqVd0G77mLXbAsyrOOwThYKNcQWlSlZOSo9MCadik_s9hbdYZijn40AjEnld9H8r2gmUJkiHkNJf9yPdaNiRXqC_HFA93VJwStS0DU8LUwK9VB1VoU0rmP6e_b0VJhYoWtGpXNSwcjq_L-HXsUZGUSkW7mfgjoVTvJA3EK7a-04E2KRdc_LkSbYQfJEyj9QQKNcANtTY1PMXMgJzIChZiCHJE56vjzmASIeQg', badge: 'TRENDING', isNew: false, stores: [{ name: 'Croma Indiranagar', price: 7990, dist: '0.8 km' }, { name: 'Sangeetha Mobiles', price: 8290, dist: '1.2 km' }, { name: 'Pai Electronics', price: 8490, dist: '2.1 km' }] },
    { id: 'p2', name: 'AeroRun Pro Mesh Sneakers', category: 'Fashion', tab: 'Fashion', price: 2499, mrp: 4299, discount: 42, rating: 4.7, reviews: 218, sold: '890+ sold nearby', store: 'Urban Sole Studio', distance: '1.1 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCudaXAZUadVgVOKu4xRmRFx4wCSBqc0Vf3ueuAzm-pMmbDyl4x9mcGMostRnNN4Jfhme3PRNLu1IH_N_0hs95PXbhqoHE_dKVak93yUW1vhPTRCLdsjUqkaw7mzPFI2OQPf09nUKvbG_dZB0kEp1PD0BOH7PkcsWDeYnRNTUppmBs3bQYOTPbt9bd5UQm01Wgudy1wcccZ22Iwd5WOeHvXBgg_JYVekxZAmyS61IKkJsWTkGz2mwLo', badge: 'BEST SELLER', isNew: false, stores: [{ name: 'Urban Sole Studio', price: 2499, dist: '1.1 km' }, { name: 'Metro Footwear', price: 2699, dist: '1.8 km' }] },
    { id: 'p3', name: 'ChronoFit AMOLED Smartwatch', category: 'Electronics', tab: 'Electronics', price: 3299, mrp: 5999, discount: 45, rating: 4.9, reviews: 415, sold: '1.5k+ sold nearby', store: 'Gadget Hub 100ft Rd', distance: '0.6 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAH6L6KvawM4IGjZqCmA_aaNNfKeGEolBYrpjbCZhtXHutiXsGh06z3PrSHdGQkoWiNzrlRySTC4UNIVS7kvdXTabU_plIlLgTMCWFJh2PvfsPkyraJH6w9FZT2Pl1fgDcnd4K1G28lmCd3tfMKQlGWTWLCYfXCC9gAj9GC7-SfcjHz6Nn_yh-eApj1z3UDF4p4al0b0TiWxRIIZpoT394OpQsJlwteLyziv4EtqnpFxN5C1A', badge: 'TOP RATED', isNew: true, stores: [{ name: 'Gadget Hub 100ft Rd', price: 3299, dist: '0.6 km' }, { name: 'Poorvika Mobiles', price: 3499, dist: '1.4 km' }] },
    { id: 'p4', name: 'Barista Drip Coffee Maker 800W', category: 'Home', tab: 'Food', price: 2890, mrp: 4500, discount: 36, rating: 4.6, reviews: 164, sold: '540+ sold nearby', store: 'HomeTown Kitchens', distance: '1.5 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrB0bR8kk8IW_RoRVt_AyYwtopvDEch_-QzMLXZsZesDiuLtj33EcXD-fh4XuHQA7Bj3LGzXW0cOfNDp8mVpWDigGOYZfU60rav0LcIGr2ejSgpDMt17FMs__md5b_vfYpyqt8ytZ0zasbmB_H3w4sNplaF_bGEb7_lNRSiPZJdSLYheqxctaVoMOf-BC8UPe0Qtj4VkNDcBzshmNUGaoEisSCgYObS-tftM8uybVExJQ65eo-uhwlJVxHrXKw', badge: 'HOT DEAL', isNew: false, stores: [{ name: 'HomeTown Kitchens', price: 2890, dist: '1.5 km' }, { name: 'Prestige Smart Kitchen', price: 3050, dist: '1.9 km' }] },
    { id: 'p5', name: 'Botanical Glow Vitamin-C Serum', category: 'Beauty', tab: 'Beauty', price: 699, mrp: 1199, discount: 42, rating: 4.8, reviews: 512, sold: '2.1k+ sold nearby', store: 'Aura Beauty Bar', distance: '0.5 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrACNeEWZJKHGJKRz9Q8mh2BNNG_yQAq7RmrnrDEcrLZHf4D2UZwJPWPtZNEZSc5xKKZO6uk0PMBRFiDfZCwPxnt2CfK2Cz9PkJ7exN7-_lTbMYiOzHBF4-wqpXYD-loqCvN85yqoGnu2VhV1jNF9bEPbaD1Alp1x51iSvSQIWbSzBD5iwaoamuoThU1oWucLTkx1fL8d_DCgxfAPnDcDkfJBI7X22De54AkYqXq5IG4KlMJfWxYOXFmh', badge: 'BEST SELLER', isNew: false, stores: [{ name: 'Aura Beauty Bar', price: 699, dist: '0.5 km' }, { name: 'Health & Glow', price: 749, dist: '0.9 km' }] },
    { id: 'p6', name: 'Nomad 30L Water-Resistant Backpack', category: 'Fashion', tab: 'Fashion', price: 1499, mrp: 2799, discount: 46, rating: 4.7, reviews: 189, sold: '720+ sold nearby', store: 'TrailBlaze Gear', distance: '1.9 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCI6a-4iDBshsw7Mr04u3LRWSSJt7fcGT6WZ8JzKbxPz5KYmIs7-c24r_7ruubnXlez1HCz61-MoB2cDopOJKQUIr1JfFFKuvBQR-VR-oEAw3kEBrp5sNRHx0_c2HPbsSYpMYSCIljLWBK16HvRxcD_B8j3xVgO7YrSGpyq9E5yYjfTKV1rkQYr62cyIpuYMrqiTaFoE_3oEae8twbDMzxoW0gzMl-KiHQSuRg9axAz7ib-h1R246cA', badge: 'NEW', isNew: true, stores: [{ name: 'TrailBlaze Gear', price: 1499, dist: '1.9 km' }, { name: 'Wildcraft Indiranagar', price: 1699, dist: '2.4 km' }] },
    { id: 'p7', name: 'Organic Cold-Pressed Grocery Combo', category: 'Grocery', tab: 'Grocery', price: 549, mrp: 799, discount: 31, rating: 4.9, reviews: 620, sold: '3.4k+ sold nearby', store: 'Nature’s Basket Fresh', distance: '0.4 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCPqZfprM77QwUmMG3NrNFQyo4VV8CsDcTATw2zMPv3iBV8rV3hM_WcYH_N8huuBnbujbIRDuiv1KPIXC_FTTKPAH_Fj0qHsVroWKCQo_3C_ajkOkzbaTf5cAWTl7Q_yIXVGH3DFEFXZH2g7wBI_JhpemgGazVURsuw-7Us6cKkXrFb_uKStubCL8qfJtzjhRXF3lVD8wydm73PH-vykOUyz7_c4L-tITwgNOCVM4kjn2dCLoS8HR3SXw', badge: 'EXPRESS', isNew: false, stores: [{ name: 'Nature’s Basket Fresh', price: 549, dist: '0.4 km' }, { name: 'Annapurna Kirana', price: 529, dist: '0.7 km' }] },
    { id: 'p8', name: 'Artisanal Sourdough & Cold Brew Box', category: 'Food', tab: 'Food', price: 420, mrp: 580, discount: 28, rating: 4.8, reviews: 295, sold: '950+ sold nearby', store: 'Third Wave Roasters', distance: '0.7 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBzQ_GJgiZ0AYKVrBT7fJEABsNyxlhyZwMze_U3NPpAFQEbMUD4N3GlCJX03FGkCTiR3kWv5wXyMuD0Hq9kyXCv8B88T4uMKymy3SNVSVFsitL5CEwNxQ8Z6KLbuY-I5ZexESsVMnDwHzjJ-Ltuk3vNNa_FPOWUSpsg_ERJrF5w5X-jYbUjE2zFlDxm3_0y7pS0K6oH5OTSGktz0hN5EaCoyltoGgAZZa5Rt4VvRoo0Rhwmt6i5EAhdvfY', badge: 'NEW', isNew: true, stores: [{ name: 'Third Wave Roasters', price: 420, dist: '0.7 km' }, { name: 'Brik Oven Bakery', price: 440, dist: '1.0 km' }] }
  ];

  readonly bestOffers = [
    { title: 'Flash Tech Sale: Up to 47% Off', subtitle: 'Audio, smartwatches & mobile accessories from Croma & Gadget Hub.', tag: 'FLASH DEAL', badge: 'Save ₹7,000', img: this.products[0].img, cta: 'Shop Tech Deals', target: '#trending-products' },
    { title: 'Salon & Spa Combo at Home', subtitle: 'Haircut, facial & relaxing head massage by verified stylists.', tag: 'SERVICE OFFER', badge: 'Flat 35% Off', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBTW5mwl2cmHmBq3D5BVw-oBsLGNX12wNdcLZCUCp7uwoArQ7Cq1KrJ7fjGuwtqAl5B_8a0_NXJ5bcqkv9AaiZOPWt3TqgX_7qlwrRVtMUIDNmLcDUN14Vab5u7s_kZymova2roXx9kleg6I1ttzXiJMIbjD01CsESDf74ZRH2tDtQ3quJ2mhmenWQLNa13Mxq2ruffZBLVGJ89ro5AOKa5lCWCqmIsqEG7BmfbbwOfLl_vQUE', cta: 'Book Combo', target: '#best-service-offers' },
    { title: 'Weekend Kirana & Fresh Basket', subtitle: 'Free 30-min delivery on fruits, dairy & organic staples above ₹499.', tag: 'COMBO OFFER', badge: 'Extra ₹150 Off', img: this.products[6].img, cta: 'Order Groceries', target: '#category-collections' }
  ];

  readonly stores = [
    { id: 's1', name: 'Annapurna Super Kirana', category: 'Grocery & Daily Needs', dist: '0.4 km', rating: 4.8, reviews: 410, open: true, delivery: '25 min delivery', img: this.products[6].img, desc: 'Fresh vegetables, dairy, and pantry staples delivered in 25 minutes.' },
    { id: 's2', name: 'Gadget Hub 100ft Road', category: 'Electronics & Repair', dist: '0.6 km', rating: 4.9, reviews: 520, open: true, delivery: 'Same-day pickup & delivery', img: this.products[0].img, desc: 'Authorized smartphones, audio gear, and 60-minute screen repair.' },
    { id: 's3', name: 'Urban Sole & Apparel', category: 'Fashion Boutique', dist: '1.1 km', rating: 4.7, reviews: 280, open: true, delivery: '45 min trial & delivery', img: this.products[1].img, desc: 'Curated footwear, denim, and ethnic wear from local designers.' },
    { id: 's4', name: 'Aura Beauty & Salon', category: 'Beauty & Grooming', dist: '0.5 km', rating: 4.9, reviews: 640, open: true, delivery: 'At-home & in-studio', img: this.products[4].img, desc: 'Top-rated skincare products and certified salon professionals.' },
    { id: 's5', name: 'HomeCraft Decor & Lighting', category: 'Furniture & Home', dist: '1.6 km', rating: 4.6, reviews: 190, open: true, delivery: 'Same-day delivery', img: this.products[3].img, desc: 'Modern lamps, cookware, and handcrafted living room accents.' },
    { id: 's6', name: 'ProFix Home Services', category: 'Repairs & Cleaning', dist: '1.2 km', rating: 4.8, reviews: 375, open: false, delivery: 'Opens 8:00 AM', img: this.products[3].img, desc: 'Background-verified technicians for AC, plumbing, and electrical.' }
  ];

  readonly services = [
    { id: 'sv1', name: 'Split AC Foam-Jet Servicing', provider: 'ProFix Indiranagar', price: 499, mrp: 799, rating: 4.9, duration: '45 mins', img: this.stores[5].img },
    { id: 'sv2', name: 'At-Home Express Facial & Cleanup', provider: 'Aura Beauty Studio', price: 899, mrp: 1399, rating: 4.8, duration: '60 mins', img: this.stores[3].img },
    { id: 'sv3', name: '2BHK Deep Kitchen & Bath Clean', provider: 'SparkleCrew Local', price: 1499, mrp: 2199, rating: 4.7, duration: '3 hours', img: this.stores[4].img },
    { id: 'sv4', name: 'Phone Screen & Battery Express Fix', provider: 'Gadget Hub 100ft Rd', price: 1299, mrp: 1899, rating: 4.9, duration: '40 mins', img: this.stores[1].img }
  ];

  readonly serviceOffers = [
    { title: '2 AC Servicing Combo', desc: 'Includes foam-jet wash, gas check & 30-day warranty.', price: 899, mrp: 1598, save: 'Save 44%', provider: 'ProFix Indiranagar' },
    { title: 'Glow & Grooming Trio', desc: 'Hair spa, de-tan facial & manicure at your doorstep.', price: 1299, mrp: 1999, save: 'Save 35%', provider: 'Aura Beauty Studio' },
    { title: 'Full Home Sanitization + Sofa Clean', desc: 'Eco-friendly deep extraction for 5-seater sofa & carpets.', price: 1199, mrp: 1799, save: 'Save 33%', provider: 'SparkleCrew Local' }
  ];

  readonly locations = ['Indiranagar • 3 km', 'Koramangala • 4 km', 'HSR Layout • 3 km', 'Jayanagar • 5 km'];
  readonly trendingTabs = ['All', 'Food', 'Fashion', 'Electronics', 'Beauty', 'Grocery'];
  readonly sellerCategories = ['Electronics & Mobiles', 'Fashion & Clothing', 'Groceries & Kirana', 'Beauty & Salon', 'Home & Repair Services'];

  readonly cart = signal<CartItem[]>(this.readStorage<CartItem[]>('cart', [{ id: 'p1', qty: 1 }, { id: 'p5', qty: 2 }]));
  readonly wishlist = signal<string[]>(this.readStorage<string[]>('wishlist', ['p2', 'p3']));
  readonly recentlyViewed = signal<string[]>(this.readStorage<string[]>('recent', ['p1', 'p3', 'p5', 'p2']));
  readonly featuredPage = signal(0);
  readonly selectedCollectionGroup = signal<'primary' | 'secondary'>('primary');
  readonly activeTrendingTab = signal('All');
  readonly activeBestSellerFilter = signal('All');
  readonly selectedLocation = signal('Indiranagar • 3 km');
  readonly searchTerm = signal('');
  readonly autocompleteOpen = signal(false);
  readonly activeModal = signal<ActiveModal | null>(null);
  readonly selectedProduct = signal<Product | null>(null);
  readonly selectedStore = signal<(typeof this.stores)[number] | null>(null);
  readonly selectedService = signal<(typeof this.services)[number] | null>(null);
  readonly toastMessage = signal('');
  readonly toastVisible = signal(false);

  readonly cartCount = computed(() => this.cart().reduce((sum, item) => sum + item.qty, 0));
  readonly wishlistCount = computed(() => this.wishlist().length);
  readonly cartSubtotal = computed(() => this.cart().reduce((sum, item) => sum + (this.productById(item.id)?.price ?? 0) * item.qty, 0));
  readonly featuredProducts = computed(() => {
    const start = this.featuredPage() * 3;
    return this.products.slice(start, start + 3);
  });
  readonly collectionBannerGroups = {
    primary: [
      { title: 'FASHION COLLECTIONS', desc: 'Footwear, boutiques & seasonal apparel', img: this.products[1].img, target: '#best-sellers', theme: 'pink' },
      { title: 'ELECTRONICS COLLECTIONS', desc: 'Smartwatches, audio gear & mobile tech', img: this.products[0].img, target: '#featured-showcase', theme: 'muted' },
      { title: 'SPORTS & FITNESS', desc: 'Backpacks, activewear & outdoor essentials', img: this.products[5].img, target: '#trending-products', theme: 'green' }
    ],
    secondary: [
      { title: 'GROCERY COLLECTIONS', desc: 'Fresh produce, dairy & daily staples', img: this.products[6].img, target: '#category-collections', theme: 'green' },
      { title: 'BEAUTY COLLECTIONS', desc: 'Skincare serums, salon kits & grooming', img: this.products[4].img, target: '#local-services', theme: 'pink' },
      { title: 'HOME & LIFESTYLE', desc: 'Coffee makers, cookware & modern decor', img: this.products[3].img, target: '#top-rated', theme: 'muted' }
    ]
  };
  readonly activeCollectionBanners = computed(() => this.collectionBannerGroups[this.selectedCollectionGroup()]);
  readonly trendingProducts = computed(() => this.activeTrendingTab() === 'All' ? this.products : this.products.filter(p => p.tab === this.activeTrendingTab()));
  readonly bestSellerProducts = computed(() => this.activeBestSellerFilter() === 'All' ? this.products.slice(0, 4) : this.products.filter(p => p.category === this.activeBestSellerFilter()));
  readonly topRatedProducts = computed(() => [...this.products].sort((a, b) => b.rating - a.rating).slice(0, 4));
  readonly newArrivals = computed(() => [...this.products.filter(p => p.isNew), ...this.products.slice(0, 4)].slice(0, 4));
  readonly recommendedProducts = computed(() => [this.products[4], this.products[6], this.products[0], this.products[7]]);
  readonly recentProducts = computed(() => this.recentlyViewed().map(id => this.productById(id)).filter((p): p is Product => !!p).slice(0, 4));
  readonly searchResults = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return query ? this.products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)).slice(0, 4) : [];
  });
  readonly collections = computed(() => [
    { title: 'Grocery & Daily Food', subtitle: 'Fresh staples & bakery items delivered in 30 mins', items: this.products.filter(p => p.tab === 'Food' || p.tab === 'Grocery') },
    { title: 'Fashion & Footwear', subtitle: 'Neighborhood boutiques & everyday styles', items: this.products.filter(p => p.tab === 'Fashion') },
    { title: 'Electronics & Smart Gear', subtitle: 'Verified gadgets with local store warranty', items: this.products.filter(p => p.tab === 'Electronics') }
  ]);

  readonly newsletterForm = this.fb.group({ email: ['', [Validators.required, Validators.email]] });
  readonly serviceBookingForm = this.fb.group({
    slot: ['Today, 4:00 PM – 5:00 PM', Validators.required],
    address: ['12th Main, Indiranagar, Bengaluru', [Validators.required, Validators.minLength(8)]]
  });
  readonly sellerForm = this.fb.group({
    storeName: ['', [Validators.required, Validators.minLength(2)]],
    category: [this.sellerCategories[0], Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[+]?[0-9\\s-]{10,15}$/)]]
  });


  private readStorage<T>(key: string, fallback: T): T {
    try {
      const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(`bl_ultimate_state_${key}`);
      return raw ? JSON.parse(raw) as T : fallback;
    } catch { return fallback; }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem('bl_ultimate_state_cart', JSON.stringify(this.cart()));
    localStorage.setItem('bl_ultimate_state_wishlist', JSON.stringify(this.wishlist()));
    localStorage.setItem('bl_ultimate_state_recent', JSON.stringify(this.recentlyViewed()));
  }

  productById(id: string): Product | undefined { return this.products.find(product => product.id === id); }
  formatINR(value: number): string { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value); }

  addToCart(id: string): void {
    this.cart.update(items => {
      const existing = items.find(item => item.id === id);
      return existing ? items.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item) : [...items, { id, qty: 1 }];
    });
    this.persist();
    this.showToast('Added to local cart');
  }

  changeQuantity(id: string, delta: number): void {
    this.cart.update(items => items.map(item => item.id === id ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0));
    this.persist();
  }

  toggleWishlist(id: string): void {
    const exists = this.wishlist().includes(id);
    this.wishlist.update(items => exists ? items.filter(item => item !== id) : [...items, id]);
    this.persist();
    this.showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
  }

  changeFeaturedPage(direction: -1 | 1): void {
    const pageCount = Math.ceil(this.products.length / 3);
    this.featuredPage.update(page => (page + direction + pageCount) % pageCount);
  }

  openQuickView(product: Product): void {
    this.selectedProduct.set(product);
    this.recentlyViewed.update(items => [product.id, ...items.filter(id => id !== product.id)].slice(0, 4));
    this.persist();
    this.activeModal.set('quickView');
    this.autocompleteOpen.set(false);
  }

  openStore(store: (typeof this.stores)[number]): void { this.selectedStore.set(store); this.activeModal.set('store'); }
  openService(service: (typeof this.services)[number]): void { this.selectedService.set(service); this.activeModal.set('service'); }
  openModal(modal: ActiveModal): void { this.activeModal.set(modal); }
  closeModal(): void { this.activeModal.set(null); }

  selectLocation(location: string): void {
    this.selectedLocation.set(location);
    this.closeModal();
    this.showToast(`Neighborhood updated to ${location}`);
  }

  clearRecentlyViewed(): void {
    this.recentlyViewed.set([]);
    this.persist();
    this.showToast('Recently viewed history cleared');
  }

  scrollCarousel(direction: -1 | 1, element: HTMLElement): void {
    element.scrollBy({ left: direction * 320, behavior: 'smooth' });
  }

  onSearch(value: string): void {
    this.searchTerm.set(value);
    this.autocompleteOpen.set(!!value.trim());
  }

  showToast(message: string): void {
    this.toastMessage.set(message);
    this.toastVisible.set(true);
    timer(2600).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.toastVisible.set(false));
  }

  submitNewsletter(): void {
    if (this.newsletterForm.invalid) { this.newsletterForm.markAllAsTouched(); return; }
    this.newsletterForm.reset();
    this.showToast('Subscribed to weekly BazaarLocal deals!');
  }

  submitServiceBooking(): void {
    if (this.serviceBookingForm.invalid) { this.serviceBookingForm.markAllAsTouched(); return; }
    this.closeModal();
    this.showToast('Service booking confirmed! Technician assigned.');
  }

  submitSellerApplication(): void {
    if (this.sellerForm.invalid) { this.sellerForm.markAllAsTouched(); return; }
    this.closeModal();
    this.sellerForm.reset({ storeName: '', category: this.sellerCategories[0], phone: '' });
    this.showToast('Store application received! Onboarding link sent.');
  }

  checkout(): void {
    this.closeModal();
    this.showToast('Demo checkout completed. Connect an order API to place real orders.');
  }
}
