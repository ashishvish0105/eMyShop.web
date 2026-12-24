import { Injectable, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { StoreService } from '../../../core/services/store.service';
import { StoreCategory } from './components/category-details/category-details.component';

@Injectable({ providedIn: 'root' })
export class ShopConfigurationStateService {
  private readonly fb = inject(FormBuilder);
  private readonly storeService = inject(StoreService);

  readonly selectedCategory = signal<StoreCategory | null>(null);
  readonly storeData = signal<any>(null);
  readonly saveSuccess = signal('');
  readonly saveError = signal('');

  readonly categoryForm = this.fb.group({});
  readonly documentsForm = this.fb.group({
    logo: [null as File | null],
    coverImage: [null as File | null],
    galleryImages: [[] as File[]],
    gstCertificate: [null as File | null],
    businessLicense: [null as File | null],
    shopPhoto: [null as File | null],
  });
  readonly operationsForm = this.fb.group({
    workingDays: [['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']],
    openingTime: ['09:00'],
    closingTime: ['21:00'],
    weeklyHoliday: ['Sunday'],
    onlineOrdering: [true],
    homeDelivery: [true],
    pickupAvailable: [true],
    serviceAreas: [''],
  });
  readonly paymentForm = this.fb.group({
    cash: [false],
    card: [false],
    upi: [true],
    wallet: [false],
    currency: ['INR'],
    generateQr: [true],
    digitalReceipts: [true],
  });

  populateForms(data: any): void {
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

  saveSection(section: string, data: any): void {
    const storeId = this.storeService.getStoreId();
    if (!storeId) {
      this.saveError.set('No store ID found.');
      return;
    }

    this.saveSuccess.set('');
    this.saveError.set('');

    console.log(`Saving ${section} for store ${storeId}:`, data);

    setTimeout(() => {
      const titles: Record<string, string> = {
        'category-details': 'Category Details',
        'images-documents': 'Images & Documents',
        'business-operations': 'Business Operations',
        'delivery-service-areas': 'Delivery & Service Areas',
        'payment-settings': 'Payment Settings',
      };
      const title = titles[section];

      this.saveSuccess.set(`${title ?? section} saved successfully.`);
    }, 500);
  }
}
