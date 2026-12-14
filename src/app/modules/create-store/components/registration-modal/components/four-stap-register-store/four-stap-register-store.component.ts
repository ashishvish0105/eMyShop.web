import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, OnInit, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { environment } from '../../../../../../../environments/environment';

export interface StoreCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  subtitle: string;
  popular?: boolean;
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

  readonly categories: StoreCategory[] = [
    { id: 'electronics', title: 'Electronics', description: 'Smartphones, laptops, smart home devices, and accessories.', icon: 'fa-solid fa-laptop', subtitle: 'Popular choice', popular: true },
    { id: 'fashion', title: 'Fashion & Apparel', description: 'Clothing, footwear, and accessories for men, women, and kids.', icon: 'fa-solid fa-shirt', subtitle: 'Curated styles' },
    { id: 'home', title: 'Home & Kitchen', description: 'Furniture, cookware, home decor, and essential appliances.', icon: 'fa-solid fa-house', subtitle: 'Living & Dining' },
    { id: 'beauty', title: 'Beauty & Personal Care', description: 'Skincare, cosmetics, hair care, and grooming products.', icon: 'fa-solid fa-wand-magic-sparkles', subtitle: 'Self-care essentials' },
    { id: 'sports', title: 'Sports & Outdoors', description: 'Fitness equipment, outdoor gear, camping, and athletic wear.', icon: 'fa-solid fa-dumbbell', subtitle: 'Active & Trail' },
    { id: 'books', title: 'Books & Stationery', description: 'Fiction, educational books, notebooks, and office supplies.', icon: 'fa-solid fa-book-open', subtitle: 'Print & Office' },
    { id: 'toys', title: 'Toys & Games', description: 'Board games, educational toys, and action figures for all ages.', icon: 'fa-solid fa-gamepad', subtitle: 'Play & Learn' },
    { id: 'groceries', title: 'Groceries & Essentials', description: 'Daily essentials, snacks, beverages, and household pantry items.', icon: 'fa-solid fa-basket-shopping', subtitle: 'Fast moving items' },
    { id: 'automotive', title: 'Automotive Accessories', description: 'Car care products, tools, and interior/exterior electronics.', icon: 'fa-solid fa-car', subtitle: 'Auto & Hardware' },
    { id: 'health', title: 'Health & Wellness', description: 'Vitamins, nutritional supplements, and fitness trackers.', icon: 'fa-solid fa-heart-pulse', subtitle: 'Vitality & Care' }
  ];

  readonly stepItems = [
    { id: 1, title: 'Category' },
    { id: 2, title: 'Store Info' },
    { id: 3, title: 'Location & Contact' },
    { id: 4, title: 'Payments' },
    { id: 5, title: 'Review & Launch' }
  ];

  readonly paymentMethods: PaymentMethodOption[] = [
    { id: 'cash', title: 'Cash', subtitle: 'In-store', description: 'Accept cash payments at the counter.', icon: 'fa-solid fa-money-bill-wave' },
    { id: 'card', title: 'Debit / Credit Card', subtitle: 'Online & in-store', description: 'Accept secure card payments at checkout.', icon: 'fa-solid fa-credit-card' },
    { id: 'upi', title: 'UPI', subtitle: 'Popular in India', description: 'Accept instant UPI payments using a QR or payment link.', icon: 'fa-solid fa-mobile-screen-button' },
    { id: 'wallet', title: 'Digital Wallet', subtitle: 'Online wallet', description: 'Accept supported customer digital wallets.', icon: 'fa-solid fa-wallet' }
  ];

  readonly filteredCategories = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    if (!search) return this.categories;
    return this.categories.filter(category =>
      `${category.title} ${category.description}`.toLowerCase().includes(search)
    );
  });

  readonly categoryCount = computed(() => this.filteredCategories().length);
  readonly selectedCategoryData = computed(() => this.selectedCategory());
  readonly progressWidth = computed(() => `${((this.currentStep() - 1) / 4) * 100}%`);

  readonly storeForm = this.fb.group({
    storeName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
    tagline: ['', Validators.maxLength(100)],
    storeUrl: ['', [Validators.required, Validators.pattern(/^[a-z0-9-]+$/)]],
    description: ['', [Validators.required, Validators.maxLength(300)]],
    businessEmail: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]
  });

  readonly locationForm = this.fb.group({
    address: ['', [Validators.required, Validators.minLength(5)]],
    apartment: [''],
    city: ['', Validators.required],
    state: ['', Validators.required],
    postalCode: ['', [Validators.required, Validators.minLength(3)]],
    country: ['India', Validators.required],
    contactPerson: ['', Validators.required],
    contactPhone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    homeDelivery: [true],
    storePickup: [false]
  });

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
    if (step < 1 || step > 5 || this.isSubmitting()) return;

    if (step <= this.currentStep()) {
      this.currentStep.set(step);
      return;
    }

    if (step === 2 && this.selectedCategory()) {
      this.currentStep.set(2);
    } else if (step === 3 && this.selectedCategory()) {
      if (this.storeForm.invalid) {
        this.storeForm.markAllAsTouched();
        this.currentStep.set(2);
      } else {
        this.currentStep.set(3);
      }
    } else if (step === 4 && this.selectedCategory()) {
      if (this.storeForm.invalid) {
        this.storeForm.markAllAsTouched();
        this.currentStep.set(2);
      } else if (this.locationForm.invalid) {
        this.locationForm.markAllAsTouched();
        this.currentStep.set(3);
      } else {
        this.currentStep.set(4);
      }
    } else if (step === 5 && this.selectedCategory()) {
      if (this.storeForm.invalid) {
        this.storeForm.markAllAsTouched();
        this.currentStep.set(2);
      } else if (this.locationForm.invalid) {
        this.locationForm.markAllAsTouched();
        this.currentStep.set(3);
      } else if (this.paymentCount === 0) {
        this.paymentError.set('Enable at least one payment method.');
        this.currentStep.set(4);
      } else {
        this.currentStep.set(5);
      }
    }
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
    if (this.paymentCount === 0) {
      this.paymentError.set('Enable at least one payment method.');
      return;
    }
    this.paymentError.set('');
    this.currentStep.set(5);
  }

  continueToPayment(): void {
    if (this.locationForm.invalid) {
      this.locationForm.markAllAsTouched();
      return;
    }
    this.paymentError.set('');
    this.currentStep.set(4);
  }

  backToLocation(): void { this.currentStep.set(3); }
  backToPayment(): void { this.currentStep.set(4); }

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

  saveDraft(): void {
    const draft = {
      currentStep: this.currentStep(),
      category: this.selectedCategory(),
      storeInfo: this.storeForm.getRawValue(),
      locationInfo: this.locationForm.getRawValue(),
      paymentInfo: this.paymentForm.getRawValue(),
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
        if (category) this.selectedCategory.set(category);
      }
      if (draft.storeInfo && typeof draft.storeInfo === 'object') {
        this.storeForm.patchValue(draft.storeInfo);
      }
      if (draft.locationInfo && typeof draft.locationInfo === 'object') {
        this.locationForm.patchValue(draft.locationInfo);
      }
      if (draft.paymentInfo && typeof draft.paymentInfo === 'object') {
        this.paymentForm.patchValue(draft.paymentInfo);
      }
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
} else if (restoredStep >= 5 && this.paymentCount === 0) {
  restoredStep = 4;
}

this.currentStep.set(Math.max(1, Math.min(5, restoredStep)));
    } catch {
      this.draftStatus.set('Saved draft could not be restored.');
    }
  }

  requestCustomTemplate(): void {
    this.customTemplateRequested.set(true);
  }

  submitRegistration(): void {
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
    if (this.paymentCount === 0) {
      this.paymentError.set('Enable at least one payment method.');
      this.currentStep.set(4);
      return;
    }

const registrationData = {
  category: this.selectedCategory(),

  storeInfo: this.storeForm.getRawValue(),

  locationInfo: this.locationForm.getRawValue(),

  paymentInfo: {
    ...this.paymentForm.getRawValue(),
    enabledMethods: this.activePaymentMethods.map(
      method => method.id
    )
  },

  gps: {
    enabled: this.gpsEnabled(),
    latitude: this.latitude(),
    longitude: this.longitude()
  },

  submittedAt: new Date().toISOString()
};

    this.isSubmitting.set(true);
    this.http.post(`${environment.BaseUrl}Store/InsertStore`, registrationData).pipe(
      finalize(() => this.isSubmitting.set(false))
    ).subscribe({
      next: () => {
        this.isSubmitted.set(true);
        this.submitSuccess.set('Your store registration was submitted successfully.');
        this.registrationSubmitted.emit(registrationData);
        try { localStorage.removeItem('storeforge-draft'); } catch {}
      },
      error: () => {
        this.submitError.set('Registration could not be submitted. Please try again.');
      }
    });
  }

  cancelSetup(): void {
    this.storeForm.reset();
    this.locationForm.reset({ country: 'India', homeDelivery: true, storePickup: false });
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
    this.currentStep.set(1);
    this.clearGPSLocation();
    this.isSubmitted.set(false);
    this.submitSuccess.set('');
    this.submitError.set('');
    this.draftStatus.set('');
    this.customTemplateRequested.set(false);
    try { localStorage.removeItem('storeforge-draft'); } catch {}
  }
}
