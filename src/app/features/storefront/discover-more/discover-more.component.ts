
import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

type ActiveModal = 'location' | 'quickView' | null;

@Component({
  selector: 'app-discover-more',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './discover-more.component.html',
  styleUrl: './discover-more.component.scss'
})
export class DiscoverMoreComponent {

  // POPULAR CATEGORIES
  readonly categories = [
    {
      id: 'electronics',
      title: 'Electronics & Mobiles',
      subtitle: 'TECH & DEVICES',
      desc: 'Smartphones, laptops, audio gear, and express local repair shops.',
      icon: 'fa-solid fa-laptop',
      popular: true
    },
    {
      id: 'fashion',
      title: 'Fashion & Clothing',
      subtitle: 'STYLE & APPAREL',
      desc: 'Boutiques, ethnic wear, footwear, bags, and everyday essentials.',
      icon: 'fa-solid fa-shirt',
      popular: true
    },
    {
      id: 'groceries',
      title: 'Groceries & Kirana',
      subtitle: 'DAILY ESSENTIALS',
      desc: 'Fresh produce, staples, dairy, and 30-minute neighborhood delivery.',
      icon: 'fa-solid fa-basket-shopping',
      popular: true
    },
    {
      id: 'beauty',
      title: 'Beauty & Cosmetics',
      subtitle: 'SKINCARE & SALON',
      desc: 'Skincare, grooming kits, organic cosmetics, and salon studios.',
      icon: 'fa-solid fa-wand-magic-sparkles',
      popular: true
    },
    {
      id: 'restaurants',
      title: 'Food & Restaurants',
      subtitle: 'FRESH & HOT',
      desc: 'Local cafes, bakeries, tiffin kitchens, and street-food favorites.',
      icon: 'fa-solid fa-utensils',
      popular: true
    },
    {
      id: 'home',
      title: 'Furniture & Home Decor',
      subtitle: 'HOME & LIVING',
      desc: 'Cookware, lighting, furnishings, and handcrafted decor.',
      icon: 'fa-solid fa-couch',
      popular: false
    },
    {
      id: 'sports',
      title: 'Sports & Outdoors',
      subtitle: 'FITNESS & GEAR',
      desc: 'Running shoes, cycles, yoga mats, and activewear.',
      icon: 'fa-solid fa-dumbbell',
      popular: false
    },
    {
      id: 'services',
      title: 'Home & Repair Services',
      subtitle: 'ON-DEMAND PROS',
      desc: 'AC servicing, plumbing, deep cleaning, and appliance repair.',
      icon: 'fa-solid fa-screwdriver-wrench',
      popular: true
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy & Wellness',
      subtitle: 'HEALTHCARE',
      desc: '24/7 neighborhood chemists, supplements, and wellness care.',
      icon: 'fa-solid fa-kit-medical',
      popular: false
    },
    {
      id: 'books',
      title: 'Books & Stationery',
      subtitle: 'STUDY & OFFICE',
      desc: 'Textbooks, art supplies, planners, and print-on-demand.',
      icon: 'fa-solid fa-book-open',
      popular: false
    },
    {
      id: 'pets',
      title: 'Pet Care & Supplies',
      subtitle: 'PAWS & TREATS',
      desc: 'Pet food, grooming studios, toys, and vet clinics nearby.',
      icon: 'fa-solid fa-paw',
      popular: false
    },
    {
      id: 'jewelry',
      title: 'Jewelry & Watches',
      subtitle: 'FINE & FASHION',
      desc: 'Smartwatches, silver jewelry, and local watchmakers.',
      icon: 'fa-solid fa-gem',
      popular: false
    }
  ];

  // PRODUCT DATA
  // Replace with your existing product API/data.
  products: Product[] = [];

  // LOCATION
  readonly locations = [
    'Indiranagar • 3 km',
    'Koramangala • 4 km',
    'HSR Layout • 3 km',
    'Jayanagar • 5 km'
  ];

  readonly selectedLocation = signal('Indiranagar • 3 km');

  // SEARCH
  readonly searchTerm = signal('');

  readonly autocompleteOpen = signal(false);

  // MODAL
  readonly activeModal = signal<ActiveModal>(null);

  readonly selectedProduct = signal<Product | null>(null);

  // SEARCH RESULTS
  readonly searchResults = () => {

    const query = this.searchTerm().trim().toLowerCase();

    if (!query) {
      return [];
    }

    return this.products
      .filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      )
      .slice(0, 4);
  };

  // SEARCH INPUT
  onSearch(value: string): void {

    this.searchTerm.set(value);

    this.autocompleteOpen.set(!!value.trim());

  }

  // PRICE FORMAT
  formatINR(value: number): string {

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);

  }

  // OPEN MODAL
  openModal(modal: ActiveModal): void {

    this.activeModal.set(modal);

  }

  // CLOSE MODAL
  closeModal(): void {

    this.activeModal.set(null);

  }

  // SELECT LOCATION
  selectLocation(location: string): void {

    this.selectedLocation.set(location);

    this.closeModal();

  }

  // QUICK VIEW
  openQuickView(product?: Product): void {

    if (!product) {
      return;
    }

    this.selectedProduct.set(product);

    this.activeModal.set('quickView');

    this.autocompleteOpen.set(false);

  }

}
