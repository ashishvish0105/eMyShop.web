import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { startWith } from 'rxjs';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

type StockFilter = 'all' | 'in-stock' | 'out-of-stock' | 'on-sale';
type SortOption = 'recent' | 'price-low' | 'price-high' | 'discount';
type ViewMode = 'grid' | 'list';

interface FilterValues {
  search: string;
  category: string;
  stock: StockFilter;
  sort: SortOption;
}

interface ToastState {
  title: string;
  message: string;
  success: boolean;
}

export interface WishlistProduct {
  id: number;
  name: string;
  brand: string;
  category: string;
  categoryLabel: string;
  sku: string;
  image: string;
  stock: 'in-stock' | 'out-of-stock';
  stockLabel: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviews: number;
  variant: string;
  alertActive: boolean;
  added: string;
  restock?: string;
  notice?: string;
  similar?: string;
  shipping?: string;
  onSale: boolean;
}

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CurrencyPipe, ReactiveFormsModule, SectionTitleComponent],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {
  private toastTimer?: ReturnType<typeof setTimeout>;

  get PageDetails(): {
    Title: string;
    Description: string;
    badge: string;
  } {
    return {
      Title: 'My Wishlist',
      Description:
        'Your favorite products, saved for later. Move items to your cart or track automated price drop alerts.',
      badge: `${this.totalSaved()} Saved Items`
    };
  }

  readonly filterForm = new FormGroup({
    search: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(80)]
    }),
    category: new FormControl('all', { nonNullable: true }),
    stock: new FormControl<StockFilter>('all', { nonNullable: true }),
    sort: new FormControl<SortOption>('recent', { nonNullable: true })
  });

  readonly products = signal<WishlistProduct[]>([
    {
      id: 1,
      name: 'eMyshop Air Flow Runner Pro - Neon Lime',
      brand: 'eMyshop Lab',
      category: 'running',
      categoryLabel: 'Running',
      sku: 'EMS-AC-104',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDDSzG25fYCoauvM6wfpV3dPnC7cPSn8U7t20pFgzD4aaeuaXrm8IOieO0BztMeFUAlQ5MPUPEKJO9ZXKXdVYXplMNVtArZygHBIzqKfsIOrXnVddXCvP30Xnvib_7964E2h1CWC67XUtUIeAKNVAmzaN7lvSrmSxHLANT5POPjD90kEbQM2itY-wt46s4kvxFwD0jTfGVOLpPFSfxYgFvIzEBI-935Zx0HO_TDLzE',
      stock: 'in-stock',
      stockLabel: 'In Stock (5 left)',
      price: 129,
      originalPrice: 154,
      discount: '-16%',
      rating: 4.8,
      reviews: 142,
      variant: 'Size 10.5 US Men • Neon Lime',
      alertActive: true,
      added: 'Added 3 days ago',
      onSale: true
    },
    {
      id: 2,
      name: 'Pro Training HyperLift - Chalk White',
      brand: 'AeroFlex',
      category: 'training',
      categoryLabel: 'Training',
      sku: 'EMS-SH-118',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDLPHIEs_nAnwp9Pvl7-HkrM6eNMdmyv3-UnYC7P_I3cE4-PvAkKlJkq3DR29U31SObsY1QjSvSPjf9Yp_NFLorQLiTP12DOONsd-tsvjoq1K8ShFtDQNKPSLRnyWSnYRkbMRUcAHPTxfttlBdFTHo5skCohZAaL8tWO5xYHXQcBbgyomK9gq8W5YBHW_l6PaD9-Cw_nRsyrNb6qKjzX8NfvU58zYBmp9Mdw1Hnlf8',
      stock: 'in-stock',
      stockLabel: 'In Stock',
      price: 210,
      rating: 4.9,
      reviews: 88,
      variant: 'Size 10.0 US Men • Chalk / Gum Sole',
      alertActive: true,
      added: 'Added Oct 12, 2025',
      shipping: 'Free 2-Day Shipping',
      onSale: false
    },
    {
      id: 3,
      name: 'AeroGlide Carbon Racer - Midnight Blue',
      brand: 'Dynamic Pro',
      category: 'running',
      categoryLabel: 'Marathon Racing',
      sku: 'EMS-SH-441',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDHEn5ghBIRhJjklGGS1WMT8eORNK1pxDeXY5OMWvoKVWHscQ1shJuH7vYQajuRV5ckZft2CSP0JpKRHh2TBwXkLw4TShUhhC3KgrpKlmlHe711lAzHHW4zCgn1GGxIW_SFk620giWakx9TjwFoerOBB0LTffcJZc1m_3Frbs_MVHHSOqn8oyL2MPHC49umGeYcQae2F97C-rnbohLRYZS0DpGU5ce2zFRHzY1IH1Q',
      stock: 'out-of-stock',
      stockLabel: 'Out of Stock',
      price: 185,
      rating: 4.7,
      reviews: 64,
      variant: 'Size 10.5 US Men • Midnight Blue',
      alertActive: false,
      added: 'Added Oct 08, 2025',
      restock: 'Restock: Nov 15, 2025',
      notice: "We'll alert your email & SMS as soon as your size 10.5 restocks!",
      similar: 'Find Similar Running Shoes',
      onSale: false
    },
    {
      id: 4,
      name: 'Performance Cushioned Running Socks 3–Pack',
      brand: 'eMyshop Lab',
      category: 'apparel',
      categoryLabel: 'Accessories',
      sku: 'EMS-AC-184',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD6WtINs1A1rsdyrnW4MMHbCWzE4NiM9zlrkcjRQUZOl4Xnd90nzGxdsg1JmSkv_hOhun04_IU-IMSI0rsZI0CPSzzY1NVQCGhe6RY7m4vCgjfr5yrEHfvtbqYLfFeql7SnhXwXBSquSKzPbhmhigBy0nXOImq0wCci6rAXh4mG3rfyGyjZvSkyxZVbmML-rHFLQr8BjEsvCsXGXTlMoFWJFzn8J5y-tNJOUPq3LNc',
      stock: 'in-stock',
      stockLabel: 'In Stock',
      price: 24,
      originalPrice: 30,
      discount: '-20%',
      rating: 5,
      reviews: 310,
      variant: 'Size L (US 9–12) • Black/Grey Duo',
      alertActive: true,
      added: 'Added Sep 28, 2025',
      onSale: true
    },
    {
      id: 5,
      name: "Women's Ultra Cushioned - Obsidian Navy",
      brand: 'eMyshop Lab',
      category: 'lifestyle',
      categoryLabel: 'Lifestyle',
      sku: 'EMS-SH-220',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBGIGC72ka7Xd7ZHLp9Vqsx7-PthAMZpoiysZKf7RbPWeEnVtte18SDERpm1y5YKXwuT725YCT4FBtp8r6JIOoc7GBfr0MFnLy5WNpiVmqywg_RNKhQWkk_r0B2RLJR1Olos0ovKKEBezXLrX_YQXTS4urVe3ejeLufjkeRYZAUJ58qGBz22vVfRDtwmkhFeixKmF0SiERBIKXSbuvPyP2ewq6tcF2afM8GXGhMBCU',
      stock: 'in-stock',
      stockLabel: 'In Stock',
      price: 89,
      rating: 4.6,
      reviews: 95,
      variant: 'Size 8.0 US Women • Obsidian Navy',
      alertActive: true,
      added: 'Added Sep 20, 2025',
      shipping: 'Free Member Shipping',
      onSale: false
    },
    {
      id: 6,
      name: 'CloudStratus Trail Breaker - Forest Olive',
      brand: 'Dynamic Pro',
      category: 'running',
      categoryLabel: 'Trail Running',
      sku: 'EMS-SH-305',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCcGA75-27FBs0594GNytlHhAw_ZyoDC3WxFmg99T5fo5nuH5REElOpbT9WozRp5jUO7ZY2-j56mjIGeeoIvzUqr2blE2rBP-YIB4sKcDIb3tc882Yqgs5zhph-YuxVIJwMTXgvX2ZgPMBgXauSz0MdMze5TPb61CVzlK1sesZXtAr6F6UKEFuKo-d2n9TmJzU9DV-VbyX_APrVa9SVjWNMsQaaFHWMb2l01dAPq2I',
      stock: 'out-of-stock',
      stockLabel: 'Out of Stock',
      price: 165,
      rating: 4.7,
      reviews: 52,
      variant: 'Size 10.5 US Men • Forest Olive',
      alertActive: false,
      added: 'Added Aug 14, 2025',
      restock: 'Restock: Nov 22, 2025',
      notice: 'High demand item. 18 shoppers waiting for notification.',
      similar: 'Find Similar Trail Shoes',
      onSale: false
    }
  ]);

  readonly totalSaved = signal(12);
  readonly selectedIds = signal<Set<number>>(new Set());
  readonly viewMode = signal<ViewMode>('grid');
  readonly currentPage = signal(1);
  readonly shareOpen = signal(false);
  readonly emptyOpen = signal(false);
  readonly quickViewProduct = signal<WishlistProduct | null>(null);
  readonly toast = signal<ToastState | null>(null);

  private readonly filterValues = toSignal(
    this.filterForm.valueChanges.pipe(
      startWith(this.filterForm.getRawValue())
    ),
    { initialValue: this.filterForm.getRawValue() }
  );

  readonly filteredProducts = computed(() => {
    const values = this.filterValues() as FilterValues;
    const search = values.search.trim().toLowerCase();

    const filtered = this.products().filter((product) => {
      const matchesSearch =
        !search ||
        product.name.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search) ||
        product.sku.toLowerCase().includes(search);
      const matchesCategory =
        values.category === 'all' || product.category === values.category;
      const matchesStock =
        values.stock === 'all' ||
        (values.stock === 'on-sale'
          ? product.onSale
          : product.stock === values.stock);

      return matchesSearch && matchesCategory && matchesStock;
    });

    return [...filtered].sort((a, b) => {
      switch (values.sort) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'discount':
          return (b.originalPrice ?? b.price) - (a.originalPrice ?? a.price);
        default:
          return b.id - a.id;
      }
    });
  });

  readonly pageProducts = computed(() =>
    this.currentPage() === 1 ? this.filteredProducts() : []
  );

  readonly selectedCount = computed(() => this.selectedIds().size);
  readonly allVisibleSelected = computed(() => {
    const visible = this.filteredProducts();
    return (
      visible.length > 0 &&
      visible.every((product) => this.selectedIds().has(product.id))
    );
  });

  readonly paginationPages = [1, 2, 3, 7];

  toggleProductSelection(productId: number, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    const selected = new Set(this.selectedIds());
    checked ? selected.add(productId) : selected.delete(productId);
    this.selectedIds.set(selected);
  }

  toggleSelectAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    const selected = new Set(this.selectedIds());

    this.filteredProducts().forEach((product) => {
      checked ? selected.add(product.id) : selected.delete(product.id);
    });

    this.selectedIds.set(selected);
  }

  setViewMode(mode: ViewMode): void {
    this.viewMode.set(mode);
  }

  setPage(page: number): void {
    this.currentPage.set(page);
    this.showToast(
      `Page ${page} selected`,
      page === 1
        ? 'Showing your saved wishlist products.'
        : 'This demo page has no additional saved products.',
      true
    );
  }

  addToCart(product: WishlistProduct): void {
    this.showToast(
      'Item Added to Cart!',
      `${product.name} was added with your saved size.`,
      true
    );
  }

  addAllAvailableToCart(): void {
    this.showToast(
      'All Available Added!',
      '9 ready-to-ship items have been transferred to your cart.',
      true
    );
  }

  moveSelectedToCart(): void {
    const count = this.selectedCount();
    if (!count) {
      this.showToast(
        'No Items Selected',
        'Please check the box on products you want to move.',
        false
      );
      return;
    }

    this.showToast(
      'Moved to Cart',
      `${count} item(s) transferred into your shopping cart.`,
      true
    );
  }

  removeProduct(productId: number): void {
    const product = this.products().find((item) => item.id === productId);
    if (!product) {
      return;
    }

    this.products.update((items) =>
      items.filter((item) => item.id !== productId)
    );
    this.totalSaved.update((count) => Math.max(0, count - 1));
    this.selectedIds.update((ids) => {
      const next = new Set(ids);
      next.delete(productId);
      return next;
    });
    this.showToast(
      'Product Removed',
      `${product.name} was removed from your wishlist.`,
      true
    );
  }

  removeSelectedItems(): void {
    const count = this.selectedCount();
    if (!count) {
      this.showToast(
        'No Items Selected',
        'Select items first to remove them.',
        false
      );
      return;
    }

    const ids = this.selectedIds();
    this.products.update((items) =>
      items.filter((item) => !ids.has(item.id))
    );
    this.totalSaved.update((total) => Math.max(0, total - count));
    this.selectedIds.set(new Set());
    this.showToast(
      'Items Removed',
      `${count} items were deleted from your wishlist.`,
      true
    );
  }

  notifyRestock(product: WishlistProduct): void {
    this.showToast(
      'Restock Notification Set!',
      `We will email you the moment ${product.name} is back.`,
      true
    );
  }

  openQuickView(product: WishlistProduct): void {
    this.quickViewProduct.set(product);
  }

  closeQuickView(): void {
    this.quickViewProduct.set(null);
  }

  toggleShare(): void {
    this.shareOpen.update((open) => !open);
  }

  toggleEmptyPreview(): void {
    this.emptyOpen.update((open) => !open);
  }

  async copyShareLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(
        'https://emyshop.com/wishlist/ashish-sharma-2025'
      );
      this.showToast(
        'Link Copied',
        'Wishlist link copied to clipboard.',
        true
      );
    } catch {
      this.showToast(
        'Copy Failed',
        'Clipboard access was unavailable. Copy the link manually.',
        false
      );
    }
  }

  shareVia(channel: 'twitter' | 'whatsapp' | 'email'): void {
    const url = 'https://emyshop.com/wishlist/ashish-sharma-2025';
    const text = 'Take a look at my eMyshop wishlist';
    let destination = '';

    if (channel === 'twitter') {
      destination = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    } else if (channel === 'whatsapp') {
      destination = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
    } else {
      destination = `mailto:?subject=${encodeURIComponent('My eMyshop Wishlist')}&body=${encodeURIComponent(`${text}: ${url}`)}`;
    }

    window.open(destination, '_blank', 'noopener,noreferrer');
  }

  openSupport(): void {
    this.showToast(
      'Customer Support',
      'A support specialist is ready to help.',
      true
    );
  }

  private showToast(
    title: string,
    message: string,
    success: boolean
  ): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toast.set({ title, message, success });
    this.toastTimer = setTimeout(() => this.toast.set(null), 3200);
  }
}
