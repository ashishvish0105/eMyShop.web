import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal, output } from '@angular/core';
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

  readonly registrationCompleted = output<any>();
  readonly currentStep = signal(1);
  readonly totalSteps = 4;
  readonly selectedCategory = signal<StoreCategory | null>(null);
  readonly searchTerm = signal('');
  readonly previewDevice = signal<'desktop' | 'mobile'>('desktop');
  readonly isSubmitting = signal(false);
  readonly isSubmitted = signal(false);
  readonly submitError = signal('');
  readonly submitSuccess = signal('');
  readonly draftStatus = signal('');
  readonly customTemplateRequested = signal(false);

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

  readonly filteredCategories = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    if (!search) return this.categories;
    return this.categories.filter(category =>
      `${category.title} ${category.description}`.toLowerCase().includes(search));
  });

  readonly categoryCount = computed(() => this.filteredCategories().length);
  readonly selectedCategoryData = computed(() => this.selectedCategory());

  readonly storeForm = this.fb.group({
    storeName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
    tagline: ['', Validators.maxLength(100)],
    storeUrl: ['', [Validators.required, Validators.pattern(/^[a-z0-9-]+$/)]],
    description: ['', [Validators.required, Validators.maxLength(300)]],
    businessEmail: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]
  });

  readonly locationForm = this.fb.group({
    address: ['', Validators.required],
    apartment: [''],
    city: ['', Validators.required],
    state: ['', Validators.required],
    postalCode: ['', Validators.required],
    country: ['India', Validators.required],
    contactPerson: ['', Validators.required],
    contactPhone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    homeDelivery: [true],
    storePickup: [true]
  });

  get f() { return this.storeForm.controls; }
  get l() { return this.locationForm.controls; }
  get previewName(): string { return this.storeForm.controls.storeName.value?.trim() || 'My Online Store'; }
  get previewTagline(): string { return this.storeForm.controls.tagline.value?.trim() || 'Online Store Tagline'; }
  get previewDescription(): string { return this.storeForm.controls.description.value?.trim() || 'Add your store description here.'; }
  get descriptionCount(): number { return this.storeForm.controls.description.value?.length ?? 0; }

  readonly stepItems = [
    { id: 1, title: 'Category' },
    { id: 2, title: 'Store Info' },
    { id: 3, title: 'Location & Contact' },
    { id: 4, title: 'Review & Launch' }
  ];

  readonly progressWidth = computed(() => `${((this.currentStep() - 1) / 3) * 100}%`);

  ngOnInit(): void {
    this.loadDraft();
  }

  selectCategory(category: StoreCategory): void {
    this.selectedCategory.set(category);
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

    if (step === 2 && this.selectedCategory()) this.currentStep.set(2);
    if (step === 3 && this.selectedCategory() && this.storeForm.valid) this.currentStep.set(3);
    if (step === 4 && this.selectedCategory() && this.storeForm.valid && this.locationForm.valid) this.currentStep.set(4);
  }

  continueToStoreInfo(): void {
    if (!this.selectedCategory()) {
      this.draftStatus.set('Please select a category to continue.');
      return;
    }
    this.draftStatus.set('');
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

  saveDraft(): void {
    if (typeof localStorage === 'undefined') return;
    const draft = {
      step: this.currentStep(),
      category: this.selectedCategory(),
      storeInfo: this.storeForm.getRawValue(),
      locationInfo: this.locationForm.getRawValue(),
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
    if (typeof localStorage === 'undefined') return;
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
      if (Number.isInteger(draft.step) && draft.step >= 1 && draft.step <= 4) {
        let restoredStep = draft.step;
        if (!this.selectedCategory()) {
          restoredStep = 1;
        } else if (restoredStep >= 3 && this.storeForm.invalid) {
          restoredStep = 2;
        } else if (restoredStep === 4 && this.locationForm.invalid) {
          restoredStep = 3;
        }
        this.currentStep.set(restoredStep);
      }
      this.draftStatus.set('Saved draft restored');
    } catch {
      this.draftStatus.set('Saved draft could not be restored.');
    }
  }

  requestCustomTemplate(): void {
    this.customTemplateRequested.set(true);
  }

  submitRegistration(): void {
    if (this.isSubmitting() || this.isSubmitted()) return;
    if (!this.selectedCategory()) {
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

    const registrationData = {
      category: this.selectedCategory(),
      storeInfo: this.storeForm.getRawValue(),
      locationInfo: this.locationForm.getRawValue()
    };

    this.isSubmitting.set(true);
    this.submitError.set('');
    this.submitSuccess.set('');

    this.http.post(`${environment.BaseUrl}Store/InsertStore`, registrationData).pipe(
      finalize(() => this.isSubmitting.set(false))
    ).subscribe({
      next: () => {
        this.isSubmitted.set(true);
        this.submitSuccess.set('Your store registration was submitted successfully.');
        this.registrationCompleted.emit(registrationData);
        try { localStorage.removeItem('storeforge-draft'); } catch {}
      },
      error: () => {
        this.submitError.set('Registration could not be submitted. Please try again.');
      }
    });
  }

  cancelSetup(): void {
    this.storeForm.reset();
    this.locationForm.reset({ country: 'India', homeDelivery: true, storePickup: true });
    this.selectedCategory.set(null);
    this.searchTerm.set('');
    this.currentStep.set(1);
    this.isSubmitted.set(false);
    this.submitError.set('');
    this.submitSuccess.set('');
    try { localStorage.removeItem('storeforge-draft'); } catch {}
  }

  exitSetup(): void {
    this.cancelSetup();
  }
}
