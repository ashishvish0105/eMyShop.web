
import {
  Component,
  computed,
  output,
  signal
} from '@angular/core';

export interface StoreCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  subtitle: string;
  popular?: boolean;
}

@Component({
  selector: 'app-four-stap-register-store',
  standalone: true,
  imports: [],
  templateUrl: './four-stap-register-store.component.html',
  styleUrl: './four-stap-register-store.component.scss'
})
export class FourStapRegisterStoreComponent {

  // Emit selected category to parent component
  readonly categorySelected = output<StoreCategory>();

  // Category list
  readonly categories: StoreCategory[] = [
    {
      id: 'electronics',
      title: 'Electronics',
      description: 'Smartphones, laptops, smart home devices, and accessories.',
      icon: 'fa-solid fa-laptop',
      subtitle: 'Popular choice',
      popular: true
    },
    {
      id: 'fashion',
      title: 'Fashion & Apparel',
      description: 'Clothing, footwear, and accessories for men, women, and kids.',
      icon: 'fa-solid fa-shirt',
      subtitle: 'Curated styles'
    },
    {
      id: 'home',
      title: 'Home & Kitchen',
      description: 'Furniture, cookware, home decor, and essential appliances.',
      icon: 'fa-solid fa-house',
      subtitle: 'Living & Dining'
    },
    {
      id: 'beauty',
      title: 'Beauty & Personal Care',
      description: 'Skincare, cosmetics, hair care, and grooming products.',
      icon: 'fa-solid fa-wand-magic-sparkles',
      subtitle: 'Self-care essentials'
    },
    {
      id: 'sports',
      title: 'Sports & Outdoors',
      description: 'Fitness equipment, outdoor gear, camping, and athletic wear.',
      icon: 'fa-solid fa-dumbbell',
      subtitle: 'Active & Trail'
    },
    {
      id: 'books',
      title: 'Books & Stationery',
      description: 'Fiction, educational books, notebooks, and office supplies.',
      icon: 'fa-solid fa-book-open',
      subtitle: 'Print & Office'
    },
    {
      id: 'toys',
      title: 'Toys & Games',
      description: 'Board games, educational toys, and action figures for all ages.',
      icon: 'fa-solid fa-gamepad',
      subtitle: 'Play & Learn'
    },
    {
      id: 'groceries',
      title: 'Groceries & Essentials',
      description: 'Daily essentials, snacks, beverages, and household pantry items.',
      icon: 'fa-solid fa-basket-shopping',
      subtitle: 'Fast moving items'
    },
    {
      id: 'automotive',
      title: 'Automotive Accessories',
      description: 'Car care products, tools, and interior/exterior electronics.',
      icon: 'fa-solid fa-car',
      subtitle: 'Auto & Hardware'
    },
    {
      id: 'health',
      title: 'Health & Wellness',
      description: 'Vitamins, nutritional supplements, and fitness trackers.',
      icon: 'fa-solid fa-heart-pulse',
      subtitle: 'Vitality & Care'
    }
  ];

  // Search signal
  readonly searchTerm = signal('');

  // Default selected category
  readonly selectedCategory = signal('electronics');

  // Filter categories
  readonly filteredCategories = computed(() => {

    const search = this.searchTerm()
      .trim()
      .toLowerCase();

    if (!search) {
      return this.categories;
    }

    return this.categories.filter(category =>
      category.title.toLowerCase().includes(search) ||
      category.description.toLowerCase().includes(search)
    );
  });

  // Available category count
  readonly categoryCount = computed(() =>
    this.filteredCategories().length
  );

  // Selected category details
  readonly selectedCategoryData = computed(() =>
    this.categories.find(
      category => category.id === this.selectedCategory()
    ) ?? null
  );

  // Search event
  onSearchChange(value: string): void {
    this.searchTerm.set(value);
  }

  // Category selection
  selectCategory(category: StoreCategory): void {
    this.selectedCategory.set(category.id);
  }

  // Save draft
  saveDraft(): void {

    const draft = {
      category: this.selectedCategory(),
      savedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        'storeforge-draft',
        JSON.stringify(draft)
      );

      console.log('Draft saved successfully', draft);

    } catch (error) {
      console.error('Unable to save draft:', error);
    }
  }

  // Continue to next step
  continueToStoreInfo(): void {

    const category = this.selectedCategoryData();

    if (!category) {
      return;
    }

    this.categorySelected.emit(category);
  }

  // Custom template request
  requestCustomTemplate(): void {
    console.log('Request custom template');
  }

  // Cancel setup
  cancelSetup(): void {
    console.log('Cancel setup');
  }

  // Exit setup
  exitSetup(): void {
    console.log('Exit setup');
  }

}
