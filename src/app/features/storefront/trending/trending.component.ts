import { CommonModule } from '@angular/common';
import { Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Category = 'All' | 'Electronics' | 'Fashion' | 'Grocery' | 'Beauty' | 'Home';
type RankMode = 'views' | 'bestseller' | 'rating' | 'discount' | 'new';
interface Product { id: string; name: string; brand: string; category: Exclude<Category, 'All'>; price: number; mrp: number; discount: number; rating: number; views: number; sold: number; isNew: boolean; stockLeft: number; store: string; dist: string; img: string; delivery: string; }
interface Brand { name: string; cat: string; count: string; }
interface CartItem { id: string; qty: number; }

@Component({
  selector: 'app-trending',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trending.component.html',
  styleUrl: './trending.component.scss'
})
export class TrendingComponent implements OnDestroy {
  readonly products: Product[] = [
        { id: 'p1', name: 'Sony WH-CH720N Wireless Headphones', brand: 'Sony', category: 'Electronics', price: 7990, mrp: 14990, discount: 47, rating: 4.8, views: 1840, sold: 342, isNew: false, stockLeft: 4, store: 'Croma Indiranagar', dist: '0.8 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrC4u9YgeM3ZDhdrTp_HmSQJ1M4IDYd3_5QtNuR7Edf9TCObOXGXw8nYQGqq0R4TeIsFvlujTjx_zDhh0E35KjIXOIEyTjcFPjl6jr7-kXHJKirstScc2TaCJ6qx_94-xnXHenQKFBXDukohgcr5EF5uWWzdKGn10xUCp9uz47wlibFyQOsIgcvcqfGLSsh_AZmSR8V8bSW80ozxYDp4H0aEYrRsp9o7mKBcfiTawZcCOnS9niBh9yiNug', delivery: '45 min' },
        { id: 'p2', name: 'AeroRun Pro Mesh Sneakers', brand: 'AeroRun', category: 'Fashion', price: 2499, mrp: 4299, discount: 42, rating: 4.7, views: 1290, sold: 218, isNew: true, stockLeft: 6, store: 'Urban Sole Studio', dist: '1.1 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBU_c4qpeByv1NxtPfSfFjhTHWhrnNGqO3NMICEhY6yfOY9OFQkXsszsbjRNUCAA40RG1aqwR7ct0xbrEC35NQVQ414zCTPi_nZYc93YgvNw5hPjwmjjLyAojpcojBRQg-KDv7jbO7WNApd8-ToNn9xsSZsQQQK2VgmiP_dnOgr9qeCcY8sC_zjLixQeeePYm7l9h_TnzIDhxpK_7ZPzwnCqcFWDASfZ6Sm2AztlbDUhCfXoqhy4UwH', delivery: '45 min' },
        { id: 'p3', name: 'ChronoFit AMOLED Smartwatch', brand: 'ChronoFit', category: 'Electronics', price: 3299, mrp: 5999, discount: 45, rating: 4.9, views: 2150, sold: 415, isNew: true, stockLeft: 5, store: 'Gadget Hub 100ft Rd', dist: '0.6 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAyu9BF0L4OIkAb-euytnSKh-8ed1LBPFEQ5O0TKhX9J5_RdT6PdYw60Tz403TEPts6jDWPd95nEYvArQvNCWNhu6urb625w7cQNc_mmsUo-LHlmhaO5Wr8ohhF7hp3tHx9f7LCeqFZzlmVUp_sFpEPII-3ipV1uElqOPUV1yF_O3N3Ex_nKcjiD1ay4rVOZm6g8-fUorFJt6oxZltsrKjQFdNu6qhpNQQH92ZUNp5qlAe1JQ', delivery: '35 min' },
        { id: 'p4', name: 'Barista Drip Coffee Maker 800W', brand: 'BaristaPro', category: 'Home', price: 2890, mrp: 4500, discount: 36, rating: 4.6, views: 980, sold: 164, isNew: false, stockLeft: 3, store: 'HomeTown Kitchens', dist: '1.5 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDomGxRMO10BKXIRShWYALwLbOTshGxOJ4ggivGuVdo1Hso4Voc3AcFuE1xDK5y_0bi3YR5FTyq4sHlo77dVL1x5fauR_VibxaRfE8ThTiL-IIkbpm7_Ik6S5trYyA92Y2u2US_XpVmuoxwHAFUTk4YEVrRsN-Ap56zLS7Dd0RK4szWYoWYGvZeS14MAIHMOmu6vAuYYX_38q3loAeSto2oWz9jkjYz9OHsgPG_f-7kPkqWlmz6-zENdD8NHg', delivery: 'Same-day' },
        { id: 'p5', name: 'Botanical Glow Vitamin-C Serum', brand: 'AuraCare', category: 'Beauty', price: 699, mrp: 1199, discount: 42, rating: 4.8, views: 1620, sold: 512, isNew: false, stockLeft: 9, store: 'Aura Beauty Bar', dist: '0.5 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrB4dGD2liUhCCQeK3sWCelp_2jBlO8Q2AkxI-E1gI5SeX5BAorEnSpartJSHDwLqFMnj-oHiNTmsS8mpMcJ5MS70_9rPwgJDpmfBNcJ_GLP_awdZHewxW0FPrAotzr6e1gJfoh1WZxHaDixTZxRwQXWNYHsCbZArHkADK7qOfx6fbRJ9OCmRtvFitEL8kxLhFeOHkjoSEPBmzzZ28X_lF_8Ji7PwmM5Thm8fCY_QTPa3EkJ2vZpEXWZ', delivery: '30 min' },
        { id: 'p6', name: 'Nomad 30L Water-Resistant Backpack', brand: 'NomadGear', category: 'Fashion', price: 1499, mrp: 2799, discount: 46, rating: 4.7, views: 1110, sold: 189, isNew: true, stockLeft: 7, store: 'TrailBlaze Gear', dist: '1.9 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDu7JyIB2Msi3C-Cc9vWEv7o_KCMNyD4y9_5BNiMn02K4rSzg2lTnAfotVZmJjvzTx4xZ_EHMoZVnUoiE6hD66mlikVU6k36Q4j0CFUlwXgQm9WXJ04j3deE0yEBNkhW18KlCf9zuyVLXoR3hH6zHZMhPnjOA8Ys9xwyhiLaGFuGT8l3x5O-3bkCCMg3Bhg4SVMrvNCvPVcpuuesHZrE0pyAnuQbPQRnp-YUPOfkpA3p9wyURAlXslB', delivery: 'Same-day' },
        { id: 'p7', name: 'Organic Cold-Pressed Grocery Combo', brand: 'NatureFresh', category: 'Grocery', price: 549, mrp: 799, discount: 31, rating: 4.9, views: 1940, sold: 620, isNew: false, stockLeft: 12, store: 'Nature’s Basket Fresh', dist: '0.4 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDl_8XmV1xO6my2qhWhaRBMj6NEM4D3U6VwSZtVZHjj6C24DHDFljJt2bka_htg9oKD2R-WF9iUwumHlkLQmB90ypnkY-vSVGO89afcAqQzIFtQU_dS-YR5G0G_FObgqBbNB0e3povB01V7HTDlW2Xg9Ed-y1j7mO6yBM_8j1XO7kT80P-Lu8Olw0kXzZKgcs8cuEkXVqbha3JS4_jYY59NsT61cwAjBzlHm_zpanRTEBgnJvq7mKYUYw', delivery: '25 min' },
        { id: 'p8', name: 'Artisanal Sourdough & Cold Brew Box', brand: 'ThirdWave', category: 'Grocery', price: 420, mrp: 580, discount: 28, rating: 4.8, views: 1380, sold: 295, isNew: true, stockLeft: 5, store: 'Third Wave Roasters', dist: '0.7 km', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDEk58_el7Bs-xcRzVqtWUO6fzESh3nkrHH85ik8G-XjHd9i07KPIvWY5y4T2N1fB4OeAAeXc-UbbljYDTj3QsaWSLxg_GlczBWgodgp-0WzJk-xz0AH5qMzHtQ10NL4rY0OpH7abNl13wuOKhDnsyh-Ja9qRdLR0ndguJdUdNwgUCTUCprIIp6YgPuCLUH0nD1La3Sv96d05O7eUpfFv9uqNrUtBHZTfS0lnBG2NMDf3_fq_fjhBWlkLA', delivery: '30 min' }
      ];
  readonly brands: Brand[] = [
        { name: 'Sony Audio', cat: 'Electronics', count: '14 local deals' },
        { name: 'ChronoFit', cat: 'Electronics', count: '9 local deals' },
        { name: 'AuraCare', cat: 'Beauty', count: '22 local deals' },
        { name: 'AeroRun', cat: 'Fashion', count: '11 local deals' },
        { name: 'NatureFresh', cat: 'Grocery', count: '30+ staples' },
        { name: 'BaristaPro', cat: 'Home', count: '7 kitchen picks' }
      ];
  readonly categories: Category[] = ['All', 'Electronics', 'Fashion', 'Grocery', 'Beauty', 'Home'];
  readonly rankOptions = [
    { value: 'views', label: 'Most Viewed Today' },
    { value: 'bestseller', label: 'Best Sellers' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'discount', label: 'Biggest Discount' },
    { value: 'new', label: 'New Arrivals' }
  ];

  readonly selectedCategory = signal<Category>('All');
  readonly rankMode = signal<RankMode>('views');
  readonly cart = signal<CartItem[]>([{ id: 'p1', qty: 1 }, { id: 'p5', qty: 1 }]);
  readonly wishlist = signal<string[]>(['p2', 'p3']);
  readonly activeDrawer = signal<'cart' | 'wishlist' | 'mobile' | null>(null);
  readonly quickViewProduct = signal<Product | null>(null);
  readonly toastMessage = signal('');
  readonly toastVisible = signal(false);
  readonly remainingSeconds = signal(2 * 3600 + 45 * 60 + 18);
  private countdownHandle?: ReturnType<typeof setInterval>;
  private toastHandle?: ReturnType<typeof setTimeout>;

  readonly trendingProducts = computed(() => {
    const category = this.selectedCategory();
    const mode = this.rankMode();
    const list = this.products.filter(p => category === 'All' || p.category === category);
    return [...list].sort((a, b) => {
      switch (mode) {
        case 'bestseller': return b.sold - a.sold;
        case 'rating': return b.rating - a.rating;
        case 'discount': return b.discount - a.discount;
        case 'new': return Number(b.isNew) - Number(a.isNew);
        default: return b.views - a.views;
      }
    });
  });
  readonly flashDeals = [...this.products].sort((a, b) => b.discount - a.discount).slice(0, 4);
  readonly cartCount = computed(() => this.cart().reduce((sum, item) => sum + item.qty, 0));
  readonly wishlistCount = computed(() => this.wishlist().length);
  readonly cartSubtotal = computed(() => this.cart().reduce((sum, item) => {
    const product = this.products.find(p => p.id === item.id);
    return sum + (product?.price ?? 0) * item.qty;
  }, 0));
  readonly cartItems = computed(() => this.cart().map(item => ({ ...item, product: this.products.find(p => p.id === item.id) })).filter(item => !!item.product));
  readonly wishlistItems = computed(() => this.wishlist().map(id => this.products.find(p => p.id === id)).filter((p): p is Product => !!p));
  readonly hours = computed(() => String(Math.floor(this.remainingSeconds() / 3600)).padStart(2, '0'));
  readonly minutes = computed(() => String(Math.floor((this.remainingSeconds() % 3600) / 60)).padStart(2, '0'));
  readonly seconds = computed(() => String(this.remainingSeconds() % 60).padStart(2, '0'));

  constructor() {
    this.restoreState();
    this.countdownHandle = setInterval(() => this.remainingSeconds.update(value => Math.max(0, value - 1)), 1000);
  }
  ngOnDestroy(): void { if (this.countdownHandle) clearInterval(this.countdownHandle); if (this.toastHandle) clearTimeout(this.toastHandle); }

  private restoreState(): void {
    try {
      const raw = localStorage.getItem('bl_v2_state');
      if (!raw) return;
      const state = JSON.parse(raw) as { cart?: CartItem[]; wishlist?: string[] };
      if (Array.isArray(state.cart)) this.cart.set(state.cart.filter(x => this.products.some(p => p.id === x.id) && x.qty > 0));
      if (Array.isArray(state.wishlist)) this.wishlist.set(state.wishlist.filter(id => this.products.some(p => p.id === id)));
    } catch { /* Ignore unavailable or malformed local storage. */ }
  }
  private persist(): void {
    try { localStorage.setItem('bl_v2_state', JSON.stringify({ cart: this.cart(), wishlist: this.wishlist() })); }
    catch { /* Storage can be disabled by the browser. */ }
  }
  formatPrice(value: number): string { return '₹' + value.toLocaleString('en-IN'); }
  selectCategory(category: Category): void { this.selectedCategory.set(category); }
  setRankMode(value: string): void { this.rankMode.set(value as RankMode); }
  isWishlisted(id: string): boolean { return this.wishlist().includes(id); }
  toggleWishlist(id: string): void {
    this.wishlist.update(items => items.includes(id) ? items.filter(x => x !== id) : [...items, id]);
    this.persist(); this.showToast('Wishlist updated');
  }
  addToCart(id: string): void {
    this.cart.update(items => {
      const found = items.find(item => item.id === id);
      return found ? items.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item) : [...items, { id, qty: 1 }];
    });
    this.persist(); this.showToast('Added to cart');
  }
  openQuickView(product: Product): void { this.quickViewProduct.set(product); }
  closeQuickView(): void { this.quickViewProduct.set(null); }
  openDrawer(drawer: 'cart' | 'wishlist' | 'mobile'): void { this.activeDrawer.set(drawer); }
  closeDrawer(): void { this.activeDrawer.set(null); }
  checkout(): void { this.activeDrawer.set(null); this.showToast('Order placed!'); }
  showToast(message: string): void {
    this.toastMessage.set(message); this.toastVisible.set(true);
    if (this.toastHandle) clearTimeout(this.toastHandle);
    this.toastHandle = setTimeout(() => this.toastVisible.set(false), 2400);
  }
  trackById(_index: number, product: Product): string { return product.id; }
}
