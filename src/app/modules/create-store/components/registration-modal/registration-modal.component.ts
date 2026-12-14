import {
  Component,
  input,
  output,
  effect,
  inject,
  computed,
  signal
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, Routes } from '@angular/router';
import { FourStapRegisterStoreComponent } from './components/four-stap-register-store/four-stap-register-store.component';

interface StoreCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  subtitle: string;
  popular?: boolean;
}



@Component({
  selector: 'app-registration-modal',
  standalone: true,
  imports: [ReactiveFormsModule, FourStapRegisterStoreComponent],
  templateUrl: './registration-modal.component.html',
  styleUrl: './registration-modal.component.scss'
})
export class RegistrationModalComponent {
  private fb = inject(FormBuilder);
  private readonly router = inject(Router);

  isSubmitted = false;
  registeredShopName = '';

  onRegistrationSubmitted(registration: any): void {
    const summary = {
      shopName: registration?.storeInfo?.storeName?.trim() || '',
      categoryName: registration?.category?.title?.trim() || '',
      registrationId: registration?.registrationId?.trim() || ''
    };

    try {
      sessionStorage.setItem(
        'emyshop.registration-success',
        JSON.stringify(summary)
      );
    } catch {}

    void this.router.navigate(['/store/registration-success'], {
      state: { registrationSuccess: summary }
    });
  }

  // categories = [
  //   'Grocery & Specialty Food',
  //   'Bakery & Cafe',
  //   'Boutique & Home Goods',
  //   'Pharmacy & Wellness',
  //   'Hardware & Local Services'
  // ];

  registrationForm = this.fb.group({
    shopName: ['', Validators.required],
    ownerName: ['', Validators.required],
    category: ['Grocery & Specialty Food', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [
      Validators.required,
      Validators.pattern(/^[0-9+\-\s()]{7,20}$/)
    ]],
    address: ['', Validators.required],
    homeDelivery: [true],
    storePickup: [true]
  });

  get f() {
    return this.registrationForm.controls;
  }

  onSubmit(): void {

    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    this.registeredShopName =
      this.registrationForm.controls.shopName.value?.trim() ?? '';

    // TODO: Call your backend registration API.

    this.isSubmitted = true;
  }

  resetForm(): void {
    this.registrationForm.reset({
      shopName: '',
      ownerName: '',
      category: 'Grocery & Specialty Food',
      email: '',
      phone: '',
      address: '',
      homeDelivery: true,
      storePickup: true
    });

    this.isSubmitted = false;
  }
  onCategorySelected(category: StoreCategory): void {
    console.log('Selected category:', category);

    // Navigate to Store Info step
    // this.router.navigate(['/store-setup/info']);
  }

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
      icon: 'fa-solid fa-couch',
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

  searchTerm = signal('');

  selectedCategory = signal('electronics');

  filteredCategories = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();

    if (!search) {
      return this.categories;
    }

    return this.categories.filter(category =>
      category.title.toLowerCase().includes(search) ||
      category.description.toLowerCase().includes(search)
    );
  });

  selectedCategoryData = computed(() =>
    this.categories.find(
      category => category.id === this.selectedCategory()
    )
  );

  selectCategory(category: StoreCategory): void {
    this.selectedCategory.set(category.id);
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
  }

  saveDraft(): void {
    const draft = {
      category: this.selectedCategory(),
      savedAt: new Date().toISOString()
    };

    localStorage.setItem('storeforge-draft', JSON.stringify(draft));

    console.log('Draft saved:', draft);
  }

  continueToStoreInfo(): void {
    const category = this.selectedCategoryData();

    if (!category) {
      return;
    }

    console.log('Selected category:', category);

    // Navigate to the next wizard step here.
    // Example: this.router.navigate(['/store-setup/info']);
  }

  requestCustomTemplate(): void {
    console.log('Request custom template');
  }

  cancelSetup(): void {
    console.log('Cancel store setup');
  }

  exitSetup(): void {
    console.log('Exit store setup');
  }
}
