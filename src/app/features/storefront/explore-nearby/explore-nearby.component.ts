import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Store {
  id: string; name: string; cat: string; dist: number; rating: number; reviews: number;
  hours: string; delivery: string; address: string; img: string; x: string; y: string; highlights: string[];
}
interface Offer { store: string; dist: string; price: number; delivery: string; stock: string; best: boolean; prodId: string; }
interface CompareItem { title: string; img: string; offers: Offer[]; }
interface Service { id: string; name: string; cat: string; provider: string; rating: number; price: number; duration: string; img: string; nextSlot: string; }
interface Product { id: string; name: string; price: number; img: string; }
interface CartItem { id: string; qty: number; }
interface PersistedState { cart: CartItem[]; wishlist: string[]; }

type ViewMode = 'split' | 'list' | 'map';

@Component({
  selector: 'app-explore-nearby',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './explore-nearby.component.html',
  styleUrl: './explore-nearby.component.scss'
})
export class ExploreNearbyComponent {
  readonly neighborhoods = ['Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield'];
  readonly storeCategories = ['All', 'Electronics', 'Grocery', 'Beauty', 'Fashion', 'Home'];
  readonly serviceCategories = ['All', 'Home Repair', 'Beauty', 'Cleaning', 'Tech Fix'];
  readonly compareKeys = ['headphones', 'watch', 'serum', 'grocery'];

  readonly stores: Store[] = [
{ id: 's1', name: 'Annapurna Super Kirana', cat: 'Grocery', dist: 0.4, rating: 4.8, reviews: 420, hours: 'Open • 7 AM – 10:30 PM', delivery: '25 min express', address: '100ft Road, Indiranagar', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDhTGauzcupmzBGIF3Rrx_z6325WqDrD0M8brbs7fn1EBctYMSolDj_8LuEIuWjelWq1CxVi1kqIhi9dq5EB0O4fdL4bfxPbz6T_jJr-YsrS-QKgZ2lDrGRTOuzuIDqM1Kl61kjFSNym7F2CE7bYNIc6tgLBanmo4WRR5Vc2ofuzJdu5aYqxb_K2wI5WupMgnc6vWFbrDQ5ZGb5t2VkyjnPS49qL1IlkgYxMddc2bEHpZBQ4vH1aFGNtg', x: '28%', y: '34%', highlights: ['Organic Staples', 'Fresh Dairy', 'Cold-Pressed Oils'] },
        { id: 's2', name: 'Gadget Hub 100ft Road', cat: 'Electronics', dist: 0.6, rating: 4.9, reviews: 318, hours: 'Open • 10 AM – 9:30 PM', delivery: '35 min express', address: 'Near CMH Metro, Indiranagar', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCgs9PmbqNvd2AIMjJtItsarJSWK-wxrX3yFMArKkQZoOaY5WVf3Un9-dFV2rz3ipmwVhf51Bdpo8XgoXlNhuj2ot5dLbZpMyntOzY2AUl_f_GcHRNe7MEA79uXOuWoWVSqjwFFdv5fZtYqRShTf5S34aHAElFESc0ej1ZHAzYbK_rCO0LInIgyBf5buFo1GbCUuxnIVfQVN9StC5kA4b63m0QhA32FDqOKHDEdgF2DbuGfO0yS3eoa2Ji2', x: '68%', y: '28%', highlights: ['Wireless Audio', 'Smartwatches', 'Express Repair'] },
        { id: 's3', name: 'Aura Beauty & Salon', cat: 'Beauty', dist: 0.5, rating: 4.9, reviews: 510, hours: 'Open • 9:30 AM – 9 PM', delivery: '30 min / Studio', address: '12th Main, HAL 2nd Stage', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAgldVN42NNe17zZ8OLrmQ07HKNQLZbwMAaFlvhcI4Ba83W6GPO5vTYyVcz-zfEFuVqBwybI6vrhJ1svU92sflI6XahXMiEtJcYOjZjESwd2q6LJYLOU6ykrDQdDIgz0cWqTfMkMeUaMlJqeWOU2RgNxh3Q7A78coAuWX2jQlR3K0XdR-b-IC8-eRT6tzywmpaATGAJMUj9pC93YLtcgrXqBUalk0-l2STrzhyEFL7NuT0Z5Wg', x: '36%', y: '68%', highlights: ['Vitamin-C Serums', 'At-Home Facials', 'Hair Spa'] },
        { id: 's4', name: 'Urban Sole & Apparel', cat: 'Fashion', dist: 1.1, rating: 4.7, reviews: 215, hours: 'Open • 10:30 AM – 9:30 PM', delivery: '45 min delivery', address: '80ft Road, Indiranagar', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCmrDELu8k5RSpIusrvkXdqqPYjJbBPvfafRqkKumIntL4mxtWyMjN8Sa9UH0bkpdocgTUKFaO9U_T3zLgpPBAv1tSQ0KZ1UsWofDXws38sLN0D-7_7yeTDsqsHPC6iIyd8a_vp5J4l_K_KNR5t9N30rBtRDYFcydGCnB36qaxylyIL7yuxPfBWD-XWj2SS34qMT_s7v7VX7ojMA77VCjKTyqpZZn_4lKtzkDQ9SLzqBRvWYra1', x: '76%', y: '64%', highlights: ['Running Sneakers', 'Travel Backpacks', 'Streetwear'] },
        { id: 's5', name: 'HomeTown Kitchens', cat: 'Home', dist: 1.5, rating: 4.6, reviews: 184, hours: 'Open • 10 AM – 9 PM', delivery: 'Same-day delivery', address: 'Domlur Flyover Rd', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAqQflEWbnNH4kedIg9WLlO1Z4Zjar2A2ye69BsrWZ5OhB55EbI2I1Ss9Il1zFrjcuDQVRNQc_SPYnwKzRTs3JRKCQApVPlN9OCXBgTn98F-rS02GL05Ybwt35BK3_OoJOcX4yMRqS6ufmr_RudFZHXkhMC_dh8qvztwOaNlnNNpQztdbJT7JAczwPCoSQFZ9Xrp85SnIpoX7LLxn3zrYeIpeIXBBVHwXkDwoz3AevH1wRWTQule_thHw', x: '18%', y: '72%', highlights: ['Coffee Makers', 'Cookware Sets', 'Home Decor'] },
        { id: 's6', name: 'Croma Indiranagar', cat: 'Electronics', dist: 0.8, rating: 4.8, reviews: 640, hours: 'Open • 10 AM – 10 PM', delivery: '45 min delivery', address: '100ft Rd Junction', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAGqct5aQd3Ly0i821Ed0VX72kiZT_PnsT2sOzkV7gcYULsi2yqmYoRTAvdM6PQKwRIFYn5sOrkMIAMlFYxbyTMrS40kIw6bJ0a0dcytvqfA71iziWwEhCZQ-hIJFM7XKQp2Cbv2ZmpF-OPu1YykperVwksTFrwVwhFPVijCBhZA3xUTj8J2lR54JVVpueUYh1dVfXyArX8NqA_5eMFGb2WOXpHAK68LK9SkRI4lWW0DtFSjzaFr1rhRQ', x: '62%', y: '78%', highlights: ['Sony Audio', 'Laptops', 'Smart TVs'] }
  ];

  readonly compareData: Record<string, CompareItem> = {
headphones: {
          title: 'Sony WH-CH720N Wireless Headphones',
          img: 'https://lh3.googleusercontent.com/aida/ALJJyrAGqct5aQd3Ly0i821Ed0VX72kiZT_PnsT2sOzkV7gcYULsi2yqmYoRTAvdM6PQKwRIFYn5sOrkMIAMlFYxbyTMrS40kIw6bJ0a0dcytvqfA71iziWwEhCZQ-hIJFM7XKQp2Cbv2ZmpF-OPu1YykperVwksTFrwVwhFPVijCBhZA3xUTj8J2lR54JVVpueUYh1dVfXyArX8NqA_5eMFGb2WOXpHAK68LK9SkRI4lWW0DtFSjzaFr1rhRQ',
          offers: [
            { store: 'Gadget Hub 100ft Road', dist: '0.6 km', price: 7850, delivery: '35 min', stock: '4 in stock', best: true, prodId: 'p1' },
            { store: 'Croma Indiranagar', dist: '0.8 km', price: 7990, delivery: '45 min', stock: '7 in stock', best: false, prodId: 'p1' },
            { store: 'Metro Tech Plaza', dist: '1.9 km', price: 8290, delivery: 'Same-day', stock: '2 in stock', best: false, prodId: 'p1' }
          ]
        },
        watch: {
          title: 'ChronoFit AMOLED Smartwatch',
          img: 'https://lh3.googleusercontent.com/aida/ALJJyrBak7ihJSOyTWI-4nIQJ61pRD8AJLhSUNs-JNV50SGRzL64rL9A5chndl_Baq8xjJ2jHC2ey_IKSfcJTZq1TkJbz-j-hO4rqUHgqmoaroY_rq9RU5cbm194VkUb0r4veJ5ULWzoA4JllqGYxf_PBgDOon8lirQ0X2JT_iYNMpH8QXkQUyacwi1iLbyGD8NIoHXP-odHSebkLBqoY6MF9GZbr8rlLA-3XFNbR5Ft9NPsaPYqPw',
          offers: [
            { store: 'Gadget Hub 100ft Road', dist: '0.6 km', price: 3299, delivery: '35 min', stock: '6 in stock', best: true, prodId: 'p3' },
            { store: 'Croma Indiranagar', dist: '0.8 km', price: 3499, delivery: '45 min', stock: '5 in stock', best: false, prodId: 'p3' },
            { store: 'Urban Sole & Apparel', dist: '1.1 km', price: 3590, delivery: '45 min', stock: '3 in stock', best: false, prodId: 'p3' }
          ]
        },
        serum: {
          title: 'Botanical Glow Vitamin-C Serum',
          img: 'https://lh3.googleusercontent.com/aida/ALJJyrAyypKWNifH8SQthWAFNL4LQbCfULuUnbCbtjUK73YAPhSmE5fcyFFMUBlZmZaJMxHolOP-N6pfkVIL7nc2XIcp16c9hF1f8pkrqtfjihyOIfzvnMML2Y3y0CBPoknwmmUK-9zqexbP3QKw99FrddF_ByCqaOZrIOvjvgJbJTxUvJmz13089-VjoeFG1MPFl0N9Cit4Bkdk7UtkOSzV5HyhUPF6DU4_8NA5VYZUNFQnXGEfLe5-luV7',
          offers: [
            { store: 'Aura Beauty & Salon', dist: '0.5 km', price: 699, delivery: '30 min', stock: '12 in stock', best: true, prodId: 'p5' },
            { store: 'Annapurna Super Kirana', dist: '0.4 km', price: 749, delivery: '25 min', stock: '4 in stock', best: false, prodId: 'p5' },
            { store: 'Glow Studio 80ft Rd', dist: '1.4 km', price: 799, delivery: 'Same-day', stock: '8 in stock', best: false, prodId: 'p5' }
          ]
        },
        grocery: {
          title: 'Organic Cold-Pressed Grocery Combo',
          img: 'https://lh3.googleusercontent.com/aida/ALJJyrDhTGauzcupmzBGIF3Rrx_z6325WqDrD0M8brbs7fn1EBctYMSolDj_8LuEIuWjelWq1CxVi1kqIhi9dq5EB0O4fdL4bfxPbz6T_jJr-YsrS-QKgZ2lDrGRTOuzuIDqM1Kl61kjFSNym7F2CE7bYNIc6tgLBanmo4WRR5Vc2ofuzJdu5aYqxb_K2wI5WupMgnc6vWFbrDQ5ZGb5t2VkyjnPS49qL1IlkgYxMddc2bEHpZBQ4vH1aFGNtg',
          offers: [
            { store: 'Annapurna Super Kirana', dist: '0.4 km', price: 549, delivery: '25 min', stock: '15 in stock', best: true, prodId: 'p7' },
            { store: 'Nature’s Basket Fresh', dist: '0.7 km', price: 589, delivery: '30 min', stock: '9 in stock', best: false, prodId: 'p7' },
            { store: 'GreenLeaf Organics', dist: '1.6 km', price: 610, delivery: '50 min', stock: '6 in stock', best: false, prodId: 'p7' }
          ]
        }
  };

  readonly services: Service[] = [
{ id: 'sv1', name: 'Split AC Foam-Jet Servicing', cat: 'Home Repair', provider: 'ProFix Indiranagar', rating: 4.9, price: 499, duration: '45 mins', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCu1RkNayKDbpUgXwwkoBa6Yjg-96h5wq9ewzCcKBJ9P5CRjUK5WhlxyFuFBlP4fZR7ap2cuLrEy_ZbaCZV9bll9SoatQFWeB675449Jl8zb4XgSTGR-xxZi01l9mKtMxSnlgmMuCrflNtxVZoS3dqstKzbOtRhVUz6vvQ9f0LzE6IBF69acvOjPyaYPlyynVPtCR5Tsru5-VN7r-IHixwpyz2dqVQ7qv1JjGZfxLQAHfIuCaSL73YDxbYadHY', nextSlot: 'Today, 4:00 PM' },
        { id: 'sv2', name: 'At-Home Express Facial', cat: 'Beauty', provider: 'Aura Beauty Studio', rating: 4.8, price: 899, duration: '60 mins', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAgldVN42NNe17zZ8OLrmQ07HKNQLZbwMAaFlvhcI4Ba83W6GPO5vTYyVcz-zfEFuVqBwybI6vrhJ1svU92sflI6XahXMiEtJcYOjZjESwd2q6LJYLOU6ykrDQdDIgz0cWqTfMkMeUaMlJqeWOU2RgNxh3Q7A78coAuWX2jQlR3K0XdR-b-IC8-eRT6tzywmpaATGAJMUj9pC93YLtcgrXqBUalk0-l2STrzhyEFL7NuT0Z5Wg', nextSlot: 'Today, 2:30 PM' },
        { id: 'sv3', name: '2BHK Deep Kitchen Clean', cat: 'Cleaning', provider: 'SparkleCrew Local', rating: 4.7, price: 1499, duration: '3 hrs', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAqQflEWbnNH4kedIg9WLlO1Z4Zjar2A2ye69BsrWZ5OhB55EbI2I1Ss9Il1zFrjcuDQVRNQc_SPYnwKzRTs3JRKCQApVPlN9OCXBgTn98F-rS02GL05Ybwt35BK3_OoJOcX4yMRqS6ufmr_RudFZHXkhMC_dh8qvztwOaNlnNNpQztdbJT7JAczwPCoSQFZ9Xrp85SnIpoX7LLxn3zrYeIpeIXBBVHwXkDwoz3AevH1wRWTQule_thHw', nextSlot: 'Tomorrow, 10 AM' },
        { id: 'sv4', name: 'Phone Screen Express Fix', cat: 'Tech Fix', provider: 'Gadget Hub 100ft Rd', rating: 4.9, price: 1299, duration: '40 mins', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCgs9PmbqNvd2AIMjJtItsarJSWK-wxrX3yFMArKkQZoOaY5WVf3Un9-dFV2rz3ipmwVhf51Bdpo8XgoXlNhuj2ot5dLbZpMyntOzY2AUl_f_GcHRNe7MEA79uXOuWoWVSqjwFFdv5fZtYqRShTf5S34aHAElFESc0ej1ZHAzYbK_rCO0LInIgyBf5buFo1GbCUuxnIVfQVN9StC5kA4b63m0QhA32FDqOKHDEdgF2DbuGfO0yS3eoa2Ji2', nextSlot: 'Today, 1:00 PM' }
  ];

  readonly products: Product[] = [
{ id: 'p1', name: 'Sony WH-CH720N Wireless Headphones', price: 7990, img: 'https://lh3.googleusercontent.com/aida/ALJJyrAGqct5aQd3Ly0i821Ed0VX72kiZT_PnsT2sOzkV7gcYULsi2yqmYoRTAvdM6PQKwRIFYn5sOrkMIAMlFYxbyTMrS40kIw6bJ0a0dcytvqfA71iziWwEhCZQ-hIJFM7XKQp2Cbv2ZmpF-OPu1YykperVwksTFrwVwhFPVijCBhZA3xUTj8J2lR54JVVpueUYh1dVfXyArX8NqA_5eMFGb2WOXpHAK68LK9SkRI4lWW0DtFSjzaFr1rhRQ' },
        { id: 'p2', name: 'AeroRun Pro Mesh Sneakers', price: 2499, img: 'https://lh3.googleusercontent.com/aida/ALJJyrBlnPBpHDgNarTx6wgMwYzAfpXakpW-gtaJPnqKVpgxWjOrszy_irTd_J2wLULJefgw4fPX6LaYBY3D5iu0sg-SiPd-esmQ-lwgCVNXaRvZAxMjUIDG5G_m-66RwVdUxI9B0hx0Lx4KJ30JHKl0qRtEpW_5Om9otOdoEaRgwk4Btw7pZiwK0vDL9eZZ3j0ZyC8Tq0SPJ2g5HQPUESvgsl3YXxOYgSLx1yD1Aqxft4mEithSZ3ZGxR_y' },
        { id: 'p3', name: 'ChronoFit AMOLED Smartwatch', price: 3299, img: 'https://lh3.googleusercontent.com/aida/ALJJyrBak7ihJSOyTWI-4nIQJ61pRD8AJLhSUNs-JNV50SGRzL64rL9A5chndl_Baq8xjJ2jHC2ey_IKSfcJTZq1TkJbz-j-hO4rqUHgqmoaroY_rq9RU5cbm194VkUb0r4veJ5ULWzoA4JllqGYxf_PBgDOon8lirQ0X2JT_iYNMpH8QXkQUyacwi1iLbyGD8NIoHXP-odHSebkLBqoY6MF9GZbr8rlLA-3XFNbR5Ft9NPsaPYqPw' },
        { id: 'p5', name: 'Botanical Glow Vitamin-C Serum', price: 699, img: 'https://lh3.googleusercontent.com/aida/ALJJyrAyypKWNifH8SQthWAFNL4LQbCfULuUnbCbtjUK73YAPhSmE5fcyFFMUBlZmZaJMxHolOP-N6pfkVIL7nc2XIcp16c9hF1f8pkrqtfjihyOIfzvnMML2Y3y0CBPoknwmmUK-9zqexbP3QKw99FrddF_ByCqaOZrIOvjvgJbJTxUvJmz13089-VjoeFG1MPFl0N9Cit4Bkdk7UtkOSzV5HyhUPF6DU4_8NA5VYZUNFQnXGEfLe5-luV7' },
        { id: 'p7', name: 'Organic Cold-Pressed Grocery Combo', price: 549, img: 'https://lh3.googleusercontent.com/aida/ALJJyrDhTGauzcupmzBGIF3Rrx_z6325WqDrD0M8brbs7fn1EBctYMSolDj_8LuEIuWjelWq1CxVi1kqIhi9dq5EB0O4fdL4bfxPbz6T_jJr-YsrS-QKgZ2lDrGRTOuzuIDqM1Kl61kjFSNym7F2CE7bYNIc6tgLBanmo4WRR5Vc2ofuzJdu5aYqxb_K2wI5WupMgnc6vWFbrDQ5ZGb5t2VkyjnPS49qL1IlkgYxMddc2bEHpZBQ4vH1aFGNtg' }
  ];

  readonly area = signal('Indiranagar');
  readonly query = signal('');
  readonly radius = signal(5);
  readonly storeCategory = signal('All');
  readonly serviceCategory = signal('All');
  readonly viewMode = signal<ViewMode>('split');
  readonly activeStoreId = signal('s1');
  readonly compareKey = signal('headphones');
  readonly selectedService = signal<Service | null>(null);
  readonly selectedStore = signal<Store | null>(null);
  readonly activeOverlay = signal<'store' | 'booking' | 'cart' | 'wishlist' | 'mobile' | null>(null);
  readonly toastMessage = signal('');
  readonly toastVisible = signal(false);
  readonly cart = signal<CartItem[]>([{ id: 'p1', qty: 1 }, { id: 'p5', qty: 1 }]);
  readonly wishlist = signal<string[]>(['p2', 'p3']);
  readonly bookingDate = signal('2026-12-28');
  readonly bookingSlot = signal('10:00 AM – 11:30 AM');
  readonly bookingAddress = signal('12th Main, HAL 2nd Stage, Indiranagar');
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly filteredStores = computed(() => {
    const category = this.storeCategory();
    const q = this.query().trim().toLowerCase();
    return this.stores.filter(store =>
      (category === 'All' || store.cat === category) &&
      store.dist <= this.radius() &&
      (!q || store.name.toLowerCase().includes(q) || store.cat.toLowerCase().includes(q) || store.highlights.some(item => item.toLowerCase().includes(q)))
    );
  });
  readonly activeStore = computed(() => this.filteredStores().find(store => store.id === this.activeStoreId()) ?? this.filteredStores()[0] ?? null);
  readonly filteredServices = computed(() => this.services.filter(service => this.serviceCategory() === 'All' || service.cat === this.serviceCategory()));
  readonly compareItem = computed(() => this.compareData[this.compareKey()]);
  readonly cartCount = computed(() => this.cart().reduce((sum, item) => sum + item.qty, 0));
  readonly wishlistCount = computed(() => this.wishlist().length);
  readonly cartSubtotal = computed(() => this.cart().reduce((sum, item) => sum + (this.products.find(p => p.id === item.id)?.price ?? 0) * item.qty, 0));
  readonly cartProducts = computed(() => this.cart().map(item => ({ ...item, product: this.products.find(p => p.id === item.id) })).filter(item => !!item.product));
  readonly wishlistProducts = computed(() => this.wishlist().map(id => this.products.find(p => p.id === id)).filter((p): p is Product => !!p));

  constructor() { this.restoreState(); }

  formatPrice(value: number): string { return '₹' + value.toLocaleString('en-IN'); }
  setArea(value: string): void { this.area.set(value); this.showToast(`Location set to ${value}`); }
  setQuery(value: string): void { this.query.set(value); this.ensureActiveStore(); }
  setRadius(value: string | number): void { this.radius.set(Number(value)); this.ensureActiveStore(); }
  setStoreCategory(value: string): void { this.storeCategory.set(value); this.ensureActiveStore(); }
  setServiceCategory(value: string): void { this.serviceCategory.set(value); }
  setCompareKey(value: string): void { this.compareKey.set(value); }
  setViewMode(value: ViewMode): void { this.viewMode.set(value); }
  selectStore(id: string): void { this.activeStoreId.set(id); }
  openStore(store: Store): void { this.selectedStore.set(store); this.activeOverlay.set('store'); }
  openBooking(service: Service): void { this.selectedService.set(service); this.activeOverlay.set('booking'); }
  openOverlay(name: 'cart' | 'wishlist' | 'mobile'): void { this.activeOverlay.set(name); }
  closeOverlay(): void { this.activeOverlay.set(null); }
  resetFilters(): void { this.storeCategory.set('All'); this.query.set(''); this.radius.set(5); this.ensureActiveStore(); }

  addToCart(id: string): void {
    this.cart.update(items => {
      const existing = items.find(item => item.id === id);
      return existing ? items.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item) : [...items, { id, qty: 1 }];
    });
    this.persistState(); this.showToast('Added to cart');
  }
  checkout(): void { this.activeOverlay.set(null); this.showToast('Order placed!'); }
  submitBooking(event: Event): void {
    event.preventDefault();
    if (!this.selectedService()) return;
    this.activeOverlay.set(null); this.showToast('Service booking confirmed!');
  }
  showToast(message: string): void {
    this.toastMessage.set(message); this.toastVisible.set(true);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastVisible.set(false), 2400);
  }
  private ensureActiveStore(): void {
    const list = this.filteredStores();
    if (!list.some(store => store.id === this.activeStoreId()) && list.length) this.activeStoreId.set(list[0].id);
  }
  private restoreState(): void {
    try {
      const raw = localStorage.getItem('bl_v2_state');
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(saved.cart)) this.cart.set(saved.cart);
      if (Array.isArray(saved.wishlist)) this.wishlist.set(saved.wishlist);
    } catch { /* Ignore unavailable or invalid browser storage. */ }
  }
  private persistState(): void {
    try { localStorage.setItem('bl_v2_state', JSON.stringify({ cart: this.cart(), wishlist: this.wishlist() })); }
    catch { /* Storage may be disabled by the browser. */ }
  }
}
