import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, OnInit, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { Router } from '@angular/router';
import {
  COMMON_SHOP_FIELDS,
  SHOP_CATEGORY_CONFIGS,
  ShopCategoryConfig,
  ShopRegistrationField
} from './store-category-registration.config';
import { StoreService } from '../../../../../../core/services/store.service';
import { environment } from '../../../../../../../environments/environment';

export interface StoreCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  subtitle: string;
  popular?: boolean;
  order: number;
  isActive: boolean;
}

export interface PaymentMethodOption {
  id: 'cash' | 'card' | 'upi' | 'wallet';
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-four-stap-register-store',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './four-stap-register-store.component.html',
  styleUrl: './four-stap-register-store.component.scss'
})
export class FourStapRegisterStoreComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly storeService = inject(StoreService);

  readonly categorySelected = output<StoreCategory>();
  readonly registrationSubmitted = output<any>();

  readonly currentStep = signal(1);
  readonly selectedCategory = signal<StoreCategory | null>(null);
  readonly searchTerm = signal('');
  readonly previewDevice = signal<'desktop' | 'mobile'>('desktop');
  readonly draftStatus = signal('');
  readonly customTemplateRequested = signal(false);
  readonly isGettingLocation = signal(false);
  readonly gpsEnabled = signal(false);
  readonly latitude = signal<number | null>(null);
  readonly longitude = signal<number | null>(null);
  readonly locationError = signal('');
  readonly locationSuccess = signal('');
  readonly isSubmitting = signal(false);
  readonly isSubmitted = signal(false);
  readonly submitSuccess = signal('');
  readonly submitError = signal('');
  readonly paymentError = signal('');
  readonly logoPreview = signal('');
  readonly coverPreview = signal('');
  readonly galleryPreview = signal<string[]>([]);
  readonly logoFileName = signal('');
  readonly coverFileName = signal('');
  readonly galleryFileNames = signal<string[]>([]);


  readonly categories: StoreCategory[] = [
    {
      id: 'electronics',
      title: 'Electronics & Mobiles',
      description: 'Mobile shops, laptops, computers, TVs, accessories, and electronic repair services.',
      icon: 'fa-solid fa-laptop',
      subtitle: 'Tech & Devices',
      popular: true,
      order: 1,
      isActive: false
    },
    {
      id: 'fashion',
      title: 'Fashion & Clothing',
      description: 'Clothing, footwear, boutiques, sarees, bags, and fashion accessories.',
      icon: 'fa-solid fa-shirt',
      subtitle: 'Style & Fashion',
      popular: true,
      order: 2,
      isActive: false
    },
    {
      id: 'home',
      title: 'Furniture & Home Decor',
      description: 'Furniture, kitchen appliances, cookware, lighting, and home decor.',
      icon: 'fa-solid fa-house',
      subtitle: 'Home & Living',
      order: 3,
      isActive: false
    },
    {
      id: 'beauty',
      title: 'Beauty & Cosmetics',
      description: 'Cosmetics, skincare, haircare, grooming products, and beauty supplies.',
      icon: 'fa-solid fa-wand-magic-sparkles',
      subtitle: 'Beauty & Care',
      order: 4,
      isActive: false
    },
    {
      id: 'sports',
      title: 'Sports & Outdoors',
      description: 'Sports equipment, fitness accessories, outdoor gear, and sportswear.',
      icon: 'fa-solid fa-dumbbell',
      subtitle: 'Active & Fitness',
      order: 5,
      isActive: false
    },
    {
      id: 'books',
      title: 'Books & Stationery',
      description: 'Bookstores, school supplies, stationery, notebooks, and printing products.',
      icon: 'fa-solid fa-book-open',
      subtitle: 'Print & Education',
      order: 6,
      isActive: false
    },
    {
      id: 'toys',
      title: 'Toys, Gifts & Games',
      description: 'Toy shops, board games, educational toys, gift items, and games.',
      icon: 'fa-solid fa-gamepad',
      subtitle: 'Play & Gifts',
      order: 7,
      isActive: false
    },
    {
      id: 'groceries',
      title: 'Grocery & Daily Needs',
      description: 'Kirana stores, supermarkets, packaged food, snacks, beverages, and household essentials.',
      icon: 'fa-solid fa-basket-shopping',
      subtitle: 'Daily Essentials',
      popular: true,
      order: 8,
      isActive: false
    },
    {
      id: 'automotive',
      title: 'Automobile Parts & Accessories',
      description: 'Car and bike spare parts, vehicle accessories, batteries, and auto care.',
      icon: 'fa-solid fa-car',
      subtitle: 'Auto & Mobility',
      order: 9,
      isActive: false
    },
    {
      id: 'health',
      title: 'Health & Wellness',
      description: 'Health supplements, nutrition products, fitness accessories, and wellness items.',
      icon: 'fa-solid fa-heart-pulse',
      subtitle: 'Health & Care',
      order: 10,
      isActive: false
    },
    {
      id: 'restaurants',
      title: 'Restaurants & Food',
      description: 'Restaurants, cafes, fast food shops, tiffin services, and cloud kitchens.',
      icon: 'fa-solid fa-utensils',
      subtitle: 'Food & Dining',
      popular: true,
      order: 11,
      isActive: true
    },
    {
      id: 'bakery',
      title: 'Bakery & Sweets',
      description: 'Bakeries, cake shops, sweet shops, chocolates, and dessert stores.',
      icon: 'fa-solid fa-cake-candles',
      subtitle: 'Fresh & Sweet',
      order: 12,
      isActive: false
    },
    {
      id: 'fruits-vegetables',
      title: 'Fruits & Vegetables',
      description: 'Fresh fruit shops, vegetable vendors, organic produce, and fruit markets.',
      icon: 'fa-solid fa-carrot',
      subtitle: 'Fresh Produce',
      popular: true,
      order: 13,
      isActive: false
    },
    {
      id: 'medical',
      title: 'Medical & Pharmacy',
      description: 'Medical stores, pharmacies, surgical supplies, and healthcare equipment.',
      icon: 'fa-solid fa-prescription-bottle-medical',
      subtitle: 'Medical Supplies',
      order: 14,
      isActive: false
    },
    {
      id: 'hardware',
      title: 'Hardware & Home Improvement',
      description: 'Hardware stores, paints, electrical supplies, plumbing, and building materials.',
      icon: 'fa-solid fa-screwdriver-wrench',
      subtitle: 'Tools & Hardware',
      order: 15,
      isActive: false
    },
    {
      id: 'dairy',
      title: 'Dairy & Milk Products',
      description: 'Milk shops, dairy products, paneer, cheese, butter, and ice cream.',
      icon: 'fa-solid fa-cow',
      subtitle: 'Fresh Dairy',
      order: 16,
      isActive: false
    },
    {
      id: 'meat',
      title: 'Meat, Fish & Poultry',
      description: 'Chicken shops, meat stores, fish markets, seafood, and egg shops.',
      icon: 'fa-solid fa-fish',
      subtitle: 'Fresh & Frozen',
      order: 17,
      isActive: false
    },
    {
      id: 'pets',
      title: 'Pet Shops & Supplies',
      description: 'Pet food, pet accessories, grooming products, and aquarium supplies.',
      icon: 'fa-solid fa-paw',
      subtitle: 'Pet Essentials',
      order: 18,
      isActive: false
    },
    {
      id: 'jewellery',
      title: 'Jewellery & Watches',
      description: 'Gold, silver, diamond, artificial jewellery, and watch stores.',
      icon: 'fa-solid fa-gem',
      subtitle: 'Jewellery & Style',
      order: 19,
      isActive: false
    },
    {
      id: 'tailoring',
      title: 'Tailoring & Boutique',
      description: 'Tailoring shops, blouse stitching, boutiques, embroidery, and alterations.',
      icon: 'fa-solid fa-scissors',
      subtitle: 'Custom Stitching',
      order: 20,
      isActive: false
    },
    {
      id: 'flowers-gifts',
      title: 'Flowers & Gift Shops',
      description: 'Flower shops, bouquets, personalized gifts, greeting cards, and decorations.',
      icon: 'fa-solid fa-gift',
      subtitle: 'Flowers & Gifts',
      order: 21,
      isActive: false
    },
    {
      id: 'optical',
      title: 'Optical & Eyewear',
      description: 'Eyeglasses, sunglasses, contact lenses, optical frames, and lens services.',
      icon: 'fa-solid fa-glasses',
      subtitle: 'Vision & Eyewear',
      order: 22,
      isActive: false
    },
    {
      id: 'agriculture',
      title: 'Agriculture & Farming',
      description: 'Seeds, fertilizers, farming tools, irrigation supplies, and animal feed.',
      icon: 'fa-solid fa-seedling',
      subtitle: 'Farming Supplies',
      order: 23,
      isActive: false
    },
    {
      id: 'services',
      title: 'Local Repair & Services',
      description: 'Mobile repair, appliance repair, electricians, AC repair, and local technicians.',
      icon: 'fa-solid fa-screwdriver-wrench',
      subtitle: 'Repair & Services',
      order: 24,
      isActive: false
    },
    {
      id: 'haircutting',
      title: 'Haircutting & Salon',
      description: 'Haircut shops, barber shops, beauty salons, hair styling, and grooming services.',
      icon: 'fa-solid fa-scissors',
      subtitle: 'Hair & Grooming',
      order: 25,
      isActive: true
    },
    {
      id: 'street-food',
      title: 'Street Food',
      description: 'Street food stalls, chaat shops, pani puri, fast food, snacks, and food vendors.',
      icon: 'fa-solid fa-burger',
      subtitle: 'Street Eats',
      order: 26,
      isActive: true
    },
    {
      id: 'shoes',
      title: 'Shoes & Footwear',
      description: 'Shoe shops, sports shoes, sandals, slippers, sneakers, and footwear accessories.',
      icon: 'fa-solid fa-shoe-prints',
      subtitle: 'Shoes & Style',
      order: 27,
      isActive: true
    }
  ];

  readonly stepItems = [
    { id: 1, title: 'Category' },
    { id: 2, title: 'Store Info' },
    { id: 3, title: 'Location & Contact' },
    { id: 4, title: 'Review & Submit' }
  ];

  readonly activeCategoryConfig = computed<ShopCategoryConfig | null>(() => {
    const category = this.selectedCategory();
    if (!category) return null;
    return SHOP_CATEGORY_CONFIGS.find(config => config.categoryId === category.id) ?? null;
  });

  readonly paymentMethods: PaymentMethodOption[] = [
    { id: 'cash', title: 'Cash', subtitle: 'In-store', description: 'Accept cash payments at the counter.', icon: 'fa-solid fa-money-bill-wave' },
    { id: 'card', title: 'Debit / Credit Card', subtitle: 'Online & in-store', description: 'Accept secure card payments at checkout.', icon: 'fa-solid fa-credit-card' },
    { id: 'upi', title: 'UPI', subtitle: 'Popular in India', description: 'Accept instant UPI payments using a QR or payment link.', icon: 'fa-solid fa-mobile-screen-button' },
    { id: 'wallet', title: 'Digital Wallet', subtitle: 'Online wallet', description: 'Accept supported customer digital wallets.', icon: 'fa-solid fa-wallet' }
  ];

  readonly activeCategories = computed(() =>
    this.categories
      .filter(category => category.isActive)
      .sort((a, b) => a.order - b.order)
  );

  readonly filteredCategories = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();

    return this.activeCategories().filter(category => {
      if (!search) return true;

      return `${category.title} ${category.description}`
        .toLowerCase()
        .includes(search);
    });
  });

  readonly categoryCount = computed(() => this.filteredCategories().length);
  readonly selectedCategoryData = computed(() => this.selectedCategory());
  readonly progressWidth = computed(() => `${((this.currentStep() - 1) / 3) * 100}%`);

  readonly storeForm = this.fb.group({
    storeName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
    tagline: ['', Validators.maxLength(100)],
    storeUrl: ['', [Validators.required, Validators.pattern(/^[a-z0-9-]+$/)]],
    description: ['', [Validators.required, Validators.maxLength(300)]],
    businessEmail: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    ownerName: ['', [Validators.required, Validators.minLength(3)]],
    whatsappNumber: ['', Validators.pattern(/^[0-9+\-\s()]{7,20}$/)],
    yearEstablished: ['', [Validators.min(1900), Validators.max(new Date().getFullYear())]]
  });

  readonly locationForm = this.fb.group({
    address: ['', [Validators.required, Validators.minLength(5)]],
    apartment: [''],
    city: ['', Validators.required],
    state: ['', Validators.required],
    postalCode: ['', [Validators.required, Validators.minLength(3)]],
    country: ['India', Validators.required],
    area: ['', Validators.required],
    contactPerson: ['', Validators.required],
    contactPhone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    homeDelivery: [true],
    storePickup: [false],
    gstRegistered: [false],
    gstNumber: [''],
    businessType: ['Individual', Validators.required],
    businessRegistrationNumber: ['']
  });

  readonly documentsForm = this.fb.group({
    logo: [null as File | null],
    coverImage: [null as File | null],
    galleryImages: [[] as File[]],
    gstCertificate: [null as File | null],
    businessLicense: [null as File | null],
    shopPhoto: [null as File | null]
  });

  readonly operationsForm = this.fb.group({
    workingDays: [['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']],
    openingTime: ['09:00', Validators.required],
    closingTime: ['21:00', Validators.required],
    weeklyHoliday: ['Sunday'],
    onlineOrdering: [true],
    homeDelivery: [true],
    pickupAvailable: [true],
    serviceAreas: ['', Validators.required]
  });

  categoryForm = this.fb.group<Record<string, any>>({});

  readonly paymentForm = this.fb.group({
    cash: [false],
    card: [false],
    upi: [true],
    wallet: [false],
    currency: ['INR', Validators.required],
    generateQr: [true],
    digitalReceipts: [true]
  });

  get f() { return this.storeForm.controls; }
  get l() { return this.locationForm.controls; }
  get previewName(): string { return this.storeForm.controls.storeName.value?.trim() || 'My Online Store'; }
  get previewTagline(): string { return this.storeForm.controls.tagline.value?.trim() || 'Online Store Tagline'; }
  get previewDescription(): string { return this.storeForm.controls.description.value?.trim() || 'Add your store description here.'; }
  get descriptionCount(): number { return this.storeForm.controls.description.value?.length ?? 0; }
  get paymentCount(): number {
    return this.paymentMethods.filter(method =>
      this.paymentForm.controls[method.id].value === true
    ).length;
  }
  get activePaymentMethods(): PaymentMethodOption[] {
    return this.paymentMethods.filter(method =>
      this.paymentForm.controls[method.id].value === true
    );
  }
  get enabledPaymentTitles(): string {
    return this.activePaymentMethods.map(method => method.title).join(', ');
  }
  get previewTotal(): string {
    const currency = this.paymentForm.controls.currency.value ?? 'INR';
    const labels: Record<string, string> = {
      INR: '₹1,499.00',
      USD: '$149.00',
      EUR: '€149.00',
      GBP: '£149.00'
    };
    return labels[currency] ?? labels['INR'];
  }

  ngOnInit(): void {
    this.loadDraft();
  }

  selectCategory(category: StoreCategory): void {
    this.selectedCategory.set(category);
    this.buildCategoryForm(category.id);
  }

  private buildCategoryForm(categoryId: string): void {
    const config = SHOP_CATEGORY_CONFIGS.find(
      item => item.categoryId === categoryId
    );

    this.categoryForm.reset({});

    if (!config) return;

    // Combine common and category-specific fields
    const allFields = [
      ...COMMON_SHOP_FIELDS,
      ...config.fields
    ];

    const controls: Record<string, any> = {};

    for (const field of allFields) {
      const validators = field.required
        ? [Validators.required]
        : [];

      if (field.type === 'number') {
        controls[field.key] = this.fb.control<number | null>(
          null,
          validators
        );
      } else if (field.type === 'multiselect') {
        controls[field.key] = this.fb.control<string[]>(
          [],
          validators
        );
      } else if (
        field.type === 'toggle' ||
        field.type === 'checkbox'
      ) {
        controls[field.key] = this.fb.control(false);
      } else {
        controls[field.key] = this.fb.control('', validators);
      }
    }

    this.categoryForm = this.fb.group(controls);
  }

  isCategoryFieldVisible(field: ShopRegistrationField): boolean {
    if (!field.conditionalOn) return true;

    const [key, expectedValue] = field.conditionalOn.split(':');

    const actualValue = this.categoryForm.controls[key]?.value;

    if (expectedValue === undefined) {
      return !!actualValue;
    }

    return String(actualValue) === expectedValue;
  }

  toggleCategoryOption(field: ShopRegistrationField, option: string): void {
    const control = this.categoryForm.controls[field.key];
    const selected = Array.isArray(control?.value) ? [...control.value] : [];
    const index = selected.indexOf(option);
    if (index >= 0) selected.splice(index, 1);
    else selected.push(option);
    control.setValue(selected);
    control.markAsDirty();
  }

  isCategoryOptionSelected(field: ShopRegistrationField, option: string): boolean {
    const value = this.categoryForm.controls[field.key]?.value;
    return Array.isArray(value) && value.includes(option);
  }

  displayCategoryValue(value: unknown): string {
    if (value === true) return 'Enabled';
    if (value === false) return 'Disabled';
    if (Array.isArray(value)) return value.length ? value.join(', ') : 'N/A';
    if (value === null || value === undefined || value === '') return 'N/A';
    return String(value);
  }

  onCategorySelected(category: StoreCategory): void {
    this.selectCategory(category);
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
  }

  setPreviewDevice(device: 'desktop' | 'mobile'): void {
    this.previewDevice.set(device);
  }

  goToStep(step: number): void {
    if (step < 1 || step > 4 || this.isSubmitting()) return;

    if (step <= this.currentStep()) {
      this.currentStep.set(step);
      return;
    }

    if (!this.selectedCategory()) { this.currentStep.set(1); return; }
    if (step >= 3 && this.storeForm.invalid) { this.storeForm.markAllAsTouched(); this.currentStep.set(2); return; }
    if (step >= 4 && this.locationForm.invalid) { this.locationForm.markAllAsTouched(); this.currentStep.set(3); return; }
    this.currentStep.set(step);
  }

  continueToStoreInfo(): void {
    if (!this.selectedCategory()) return;
    this.categorySelected.emit(this.selectedCategory() as StoreCategory);
    this.currentStep.set(2);
  }

  backToCategory(): void { this.currentStep.set(1); }

  continueToLocation(): void {
    if (this.storeForm.invalid) {
      this.storeForm.markAllAsTouched();
      return;
    }
    this.currentStep.set(3);
  }

  backToStoreInfo(): void { this.currentStep.set(2); }

  continueToReview(): void {
    if (this.locationForm.invalid) {
      this.locationForm.markAllAsTouched();
      return;
    }
    this.currentStep.set(4);
  }

  backToLocation(): void { this.currentStep.set(3); }

  // Old methods for 7-step wizard - commented out as they are no longer needed
  continueToPayment(): void {
    if (this.locationForm.invalid) {
      this.locationForm.markAllAsTouched();
      return;
    }
    this.paymentError.set('');
    this.currentStep.set(4);
  }
  backToPayment(): void { this.currentStep.set(6); }
  continueToCategoryDetails(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    this.currentStep.set(5);
  }
  backToCategoryDetails(): void { this.currentStep.set(4); }
  backToDocuments(): void { this.currentStep.set(5); }
  continueToOperations(): void {
    this.currentStep.set(6);
  }

  getCurrentLocation(): void {
    this.locationError.set('');
    this.locationSuccess.set('');
    if (!navigator.geolocation) {
      this.locationError.set('Geolocation is not supported by your browser.');
      return;
    }

    this.isGettingLocation.set(true);
    navigator.geolocation.getCurrentPosition(
      position => {
        this.latitude.set(position.coords.latitude);
        this.longitude.set(position.coords.longitude);
        this.gpsEnabled.set(true);
        this.isGettingLocation.set(false);
        this.locationSuccess.set('Your current GPS coordinates were detected successfully.');
      },
      error => {
        this.isGettingLocation.set(false);
        this.gpsEnabled.set(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            this.locationError.set('Location permission was denied. Please allow location access.');
            break;
          case error.POSITION_UNAVAILABLE:
            this.locationError.set('Your current location is unavailable.');
            break;
          case error.TIMEOUT:
            this.locationError.set('Location request timed out.');
            break;
          default:
            this.locationError.set('Unable to detect your location.');
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }

  clearGPSLocation(): void {
    this.gpsEnabled.set(false);
    this.latitude.set(null);
    this.longitude.set(null);
    this.locationError.set('');
    this.locationSuccess.set('');
  }

  onDocumentSelected(event: Event, controlName: 'logo' | 'coverImage' | 'gstCertificate' | 'businessLicense' | 'shopPhoto'): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type) || file.size > 5 * 1024 * 1024) {
      this.submitError.set('Choose a PDF, JPG, PNG or WebP file smaller than 5 MB.');
      input.value = '';
      return;
    }

    this.documentsForm.controls[controlName].setValue(file);
    this.documentsForm.controls[controlName].markAsTouched();
    if (controlName === 'logo') {
      this.logoFileName.set(file.name);
      if (file.type.startsWith('image/')) this.readPreview(file, this.logoPreview);
    } else if (controlName === 'coverImage') {
      this.coverFileName.set(file.name);
      if (file.type.startsWith('image/')) this.readPreview(file, this.coverPreview);
    }
  }

  onGallerySelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? [])
      .filter(file => file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024)
      .slice(0, 8);
    this.documentsForm.controls.galleryImages.setValue(files);
    this.galleryFileNames.set(files.map(file => file.name));
    this.galleryPreview.set([]);
    files.forEach(file => this.readPreview(file, value => {
      this.galleryPreview.update(current => [...current, value]);
    }));
  }

  private readPreview(file: File, target: { set(value: string): void }): void;
  private readPreview(file: File, target: (value: string) => void): void;
  private readPreview(file: File, target: any): void {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof target === 'function') target(String(reader.result));
      else target.set(String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  saveDraft(): void {
    const draft = {
      currentStep: this.currentStep(),
      category: this.selectedCategory(),
      storeInfo: this.storeForm.getRawValue(),
      locationInfo: this.locationForm.getRawValue(),
      // Removed categoryInfo, operationsInfo, paymentInfo, documentNames
      // as these are now handled in Shop Configuration page
      gps: {
        enabled: this.gpsEnabled(),
        latitude: this.latitude(),
        longitude: this.longitude()
      },
      savedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem('storeforge-draft', JSON.stringify(draft));
      this.draftStatus.set('Draft saved');
    } catch {
      this.draftStatus.set('Unable to save draft in this browser.');
    }
  }

  loadDraft(): void {
    try {
      const saved = localStorage.getItem('storeforge-draft');
      if (!saved) return;

      const draft = JSON.parse(saved);
      if (draft.category?.id) {
        const category = this.categories.find(item => item.id === draft.category.id);
        if (category) {
          this.selectedCategory.set(category);
          this.buildCategoryForm(category.id);
        }
      }
      if (draft.storeInfo && typeof draft.storeInfo === 'object') {
        this.storeForm.patchValue(draft.storeInfo);
      }
      if (draft.locationInfo && typeof draft.locationInfo === 'object') {
        this.locationForm.patchValue(draft.locationInfo);
      }
      // Removed restoration of categoryInfo, operationsInfo, paymentInfo, documentNames
      // as these are now handled in Shop Configuration page, not during registration
      if (draft.gps && typeof draft.gps === 'object') {
        this.gpsEnabled.set(draft.gps.enabled === true);
        this.latitude.set(typeof draft.gps.latitude === 'number' ? draft.gps.latitude : null);
        this.longitude.set(typeof draft.gps.longitude === 'number' ? draft.gps.longitude : null);
      }

      let restoredStep = Number.isInteger(draft.currentStep)
        ? draft.currentStep
        : 1;

      if (!this.selectedCategory()) {
        restoredStep = 1;
      } else if (restoredStep >= 3 && this.storeForm.invalid) {
        restoredStep = 2;
      } else if (restoredStep >= 4 && this.locationForm.invalid) {
        restoredStep = 3;
      }

      // Cap at 4 steps for new registration flow
      this.currentStep.set(Math.max(1, Math.min(4, restoredStep)));
    } catch {
      this.draftStatus.set('Saved draft could not be restored.');
    }
  }

  requestCustomTemplate(): void {
    this.customTemplateRequested.set(true);
  }

  submitRegistration(): void {
    debugger; 
    if (this.isSubmitting() || this.isSubmitted()) return;
    this.submitError.set('');
    this.submitSuccess.set('');

    if (!this.selectedCategory()) {
      this.submitError.set('Please select a store category.');
      this.currentStep.set(1);
      return;
    }
    if (this.storeForm.invalid) {
      this.storeForm.markAllAsTouched();
      this.currentStep.set(2);
      return;
    }
    if (this.locationForm.invalid) {
      this.locationForm.markAllAsTouched();
      this.currentStep.set(3);
      return;
    }
    if (this.locationForm.controls.gstRegistered.value &&
      !this.locationForm.controls.gstNumber.value?.trim()) {
      this.locationForm.controls.gstNumber.setErrors({ required: true });
      this.locationForm.markAllAsTouched();
      this.currentStep.set(3);
      return;
    }

    // Simplified registration data - only basic info for 4-step registration
    const registrationData = {
      category: this.selectedCategory(),
      storeInfo: this.storeForm.getRawValue(),
      locationInfo: this.locationForm.getRawValue(),
      gps: {
        enabled: this.gpsEnabled(),
        latitude: this.latitude(),
        longitude: this.longitude()
      },
      submittedAt: new Date().toISOString()
    };

    const formData = new FormData();
    formData.append('registration', JSON.stringify(registrationData));

    this.isSubmitting.set(true);

    try {
      this.isSubmitted.set(true);
      this.submitSuccess.set('Your store registration was submitted successfully.');

      // Static registration ID for testing
      const registrationId = 'TEST-12345';

      // Save store ID
      this.storeService.setStoreId(registrationId);

      this.registrationSubmitted.emit({
        ...registrationData,
        registrationId: registrationId
      });

      try {
        localStorage.removeItem('storeforge-draft');
      } catch { }

      // Navigate to success page
      setTimeout(() => {
        this.router.navigate(['/store/registration-success'], {
          state: {
            registrationSuccess: {
              shopName: this.storeForm.value.storeName || 'Test Store',
              categoryName: this.selectedCategory()?.title || 'Electronics',
              registrationId: registrationId
            }
          }
        });
      }, 1500);
    } catch (error) {
      this.submitError.set('An error occurred while submitting your registration. Please try again.');
    }

    // this.http.post(`${environment.BaseUrl}Store/InsertStore`, formData).pipe(
    //   finalize(() => this.isSubmitting.set(false))
    // ).subscribe({
    //   next: (response: any) => {
    //     this.isSubmitted.set(true);
    //     this.submitSuccess.set('Your store registration was submitted successfully.');
    //     const registrationId =
    //       response?.id ??
    //       response?.storeId ??
    //       response?.registrationId ??
    //       response?.data?.id ??
    //       response?.data?.storeId ??
    //       response?.data?.registrationId;

    //     // Save store ID for use in Shop Configuration page
    //     if (registrationId) {
    //       this.storeService.setStoreId(String(registrationId));
    //     }

    //     this.registrationSubmitted.emit({
    //       ...registrationData,
    //       registrationId: registrationId != null ? String(registrationId) : undefined
    //     });
    //     try { localStorage.removeItem('storeforge-draft'); } catch {}

    //     // Redirect to registration success page after successful registration
    //     setTimeout(() => {
    //       this.router.navigate(['/store/registration-success'], {
    //         state: {
    //           registrationSuccess: {
    //             shopName: this.storeForm.value.storeName,
    //             categoryName: this.selectedCategory()?.title,
    //             registrationId: registrationId != null ? String(registrationId) : undefined
    //           }
    //         }
    //       });
    //     }, 1500);
    //   },
    //   error: () => {
    //     this.submitError.set('Registration could not be submitted. Please try again.');
    //   }
    // });
  }

  cancelSetup(): void {
    this.storeForm.reset();
    this.locationForm.reset({ country: 'India', homeDelivery: true, storePickup: false });
    this.categoryForm.reset({});
    this.operationsForm.reset({
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      openingTime: '09:00',
      closingTime: '21:00',
      weeklyHoliday: 'Sunday',
      onlineOrdering: true,
      homeDelivery: true,
      pickupAvailable: true,
      serviceAreas: ''
    });
    this.paymentForm.reset({
      cash: false,
      card: false,
      upi: true,
      wallet: false,
      currency: 'INR',
      generateQr: true,
      digitalReceipts: true
    });
    this.selectedCategory.set(null);
    this.searchTerm.set('');
    this.documentsForm.reset({ logo: null, coverImage: null, galleryImages: [], gstCertificate: null, businessLicense: null, shopPhoto: null });
    this.logoPreview.set('');
    this.coverPreview.set('');
    this.galleryPreview.set([]);
    this.logoFileName.set('');
    this.coverFileName.set('');
    this.galleryFileNames.set([]);
    this.currentStep.set(1);
    this.clearGPSLocation();
    this.isSubmitted.set(false);
    this.submitSuccess.set('');
    this.submitError.set('');
    this.draftStatus.set('');
    this.customTemplateRequested.set(false);
    try { localStorage.removeItem('storeforge-draft'); } catch { }
  }
}
