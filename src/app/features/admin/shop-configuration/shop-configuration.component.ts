import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { StoreService } from '../../../core/services/store.service';
import { SectionTitleWithbuttonsComponent } from '../../components/section-title-withbuttons/section-title-withbuttons.component';
import { CategoryDetailsComponent } from './components/category-details/category-details.component';
import { ShopImagesDocumentsComponent } from './components/shop-images-documents/shop-images-documents.component';
import { BusinessOperationsComponent } from './components/business-operations/business-operations.component';
import { PaymentSettingsComponent } from './components/payment-settings/payment-settings.component';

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

@Component({
  selector: 'app-shop-configuration',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SectionTitleWithbuttonsComponent,
    CategoryDetailsComponent,
    ShopImagesDocumentsComponent,
    BusinessOperationsComponent,
    PaymentSettingsComponent
  ],
  templateUrl: './shop-configuration.component.html',
  styleUrl: './shop-configuration.component.scss'
})
export class ShopConfigurationComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly storeService = inject(StoreService);

  readonly activeTab = signal<string>('category-details');
  readonly isLoading = signal(false);
  readonly loadingError = signal('');
  readonly saveSuccess = signal('');
  readonly saveError = signal('');

  readonly tabs = [
    { id: 'category-details', title: 'Category Details', icon: 'fa-solid fa-layer-group' },
    { id: 'images-documents', title: 'Images & Documents', icon: 'fa-solid fa-images' },
    { id: 'business-operations', title: 'Business Operations', icon: 'fa-solid fa-clock' },
    { id: 'delivery-service', title: 'Delivery & Service Areas', icon: 'fa-solid fa-truck' },
    { id: 'payment-settings', title: 'Payment Settings', icon: 'fa-solid fa-credit-card' }
  ];

  selectedCategory = signal<StoreCategory | null>(null);
  storeData = signal<any>(null);

  // Forms for each section
  categoryForm = this.fb.group({});
  documentsForm = this.fb.group({
    logo: [null as File | null],
    coverImage: [null as File | null],
    galleryImages: [[] as File[]],
    gstCertificate: [null as File | null],
    businessLicense: [null as File | null],
    shopPhoto: [null as File | null]
  });
  operationsForm = this.fb.group({
    workingDays: [['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']],
    openingTime: ['09:00'],
    closingTime: ['21:00'],
    weeklyHoliday: ['Sunday'],
    onlineOrdering: [true],
    homeDelivery: [true],
    pickupAvailable: [true],
    serviceAreas: ['']
  });
  paymentForm = this.fb.group({
    cash: [false],
    card: [false],
    upi: [true],
    wallet: [false],
    currency: ['INR'],
    generateQr: [true],
    digitalReceipts: [true]
  });

  ngOnInit(): void {
    this.loadStoreData();
  }

  loadStoreData(): void {
    const storeId: string | null = this.storeService.getStoreId();
    if (!storeId) {
      this.loadingError.set('No store ID found. Please register your store first.');
      return;
    }

    this.isLoading.set(true);
    this.loadingError.set('');

    // TODO: Replace with actual API call when backend is ready
    // this.http.get(`${environment.BaseUrl}Store/GetStoreById/${storeId}`).subscribe({
    //   next: (data) => {
    //     this.storeData.set(data);
    //     this.populateForms(data);
    //     this.isLoading.set(false);
    //   },
    //   error: (error) => {
    //     this.loadingError.set('Failed to load store data. Please try again.');
    //     this.isLoading.set(false);
    //     console.error('Error loading store data:', error);
    //   }
    // });

    // Placeholder: Simulate API call
    console.log('Loading store data for store ID:', storeId);
    setTimeout(() => {
      this.isLoading.set(false);
      // Placeholder data - will be replaced with actual API response
      this.storeData.set({
        category: { id: 'restaurants', title: 'Restaurants & Food' },
        categoryDetails: {},
        documents: {},
        operations: {},
        paymentSettings: {}
      });
      this.selectedCategory.set(this.storeData().category);
    }, 500);
  }

  populateForms(data: any): void {
    // TODO: Populate forms with actual store data when API is ready
    if (data.categoryDetails) {
      this.categoryForm.patchValue(data.categoryDetails);
    }
    if (data.operations) {
      this.operationsForm.patchValue(data.operations);
    }
    if (data.paymentSettings) {
      this.paymentForm.patchValue(data.paymentSettings);
    }
  }

  setActiveTab(tabId: string): void {
    this.activeTab.set(tabId);
    this.saveSuccess.set('');
    this.saveError.set('');
  }

  onCategorySelected(category: StoreCategory): void {
    this.selectedCategory.set(category);
  }

  saveSection(section: string, data: any): void {
    const storeId: string | null = this.storeService.getStoreId();
    if (!storeId) {
      this.saveError.set('No store ID found.');
      return;
    }

    this.saveSuccess.set('');
    this.saveError.set('');

    // TODO: Replace with actual API calls when backend is ready
    console.log(`Saving ${section} for store ${storeId}:`, data);

    // Placeholder API calls for each section
    switch (section) {
      case 'category-details':
        // this.http.put(`${environment.BaseUrl}Store/UpdateCategoryDetails`, { storeId, categoryDetails: data }).subscribe(...)
        break;
      case 'images-documents':
        // const formData = new FormData();
        // formData.append('storeId', storeId);
        // for (const key of ['logo', 'coverImage', 'gstCertificate', 'businessLicense', 'shopPhoto'] as const) {
        //   const file = this.documentsForm.controls[key].value;
        //   if (file) formData.append(key, file);
        // }
        // for (const file of this.documentsForm.controls.galleryImages.value ?? []) {
        //   formData.append('galleryImages', file);
        // }
        // this.http.put(`${environment.BaseUrl}Store/UpdateDocuments`, formData).subscribe(...)
        break;
      case 'business-operations':
        // this.http.put(`${environment.BaseUrl}Store/UpdateOperations`, { storeId, operations: data }).subscribe(...)
        break;
      case 'payment-settings':
        // this.http.put(`${environment.BaseUrl}Store/UpdatePaymentSettings`, { storeId, paymentSettings: data }).subscribe(...)
        break;
    }

    // Placeholder: Simulate successful save
    setTimeout(() => {
      this.saveSuccess.set(`${this.tabs.find(t => t.id === section)?.title} saved successfully.`);
    }, 500);
  }
}
