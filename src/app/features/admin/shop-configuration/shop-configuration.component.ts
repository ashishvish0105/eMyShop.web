import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StoreService } from '../../../core/services/store.service';
import { SectionTitleWithbuttonsComponent } from '../../components/section-title-withbuttons/section-title-withbuttons.component';
import { ShopConfigurationStateService } from './shop-configuration-state.service';

@Component({
  selector: 'app-shop-configuration',
  standalone: true,
  imports: [SectionTitleWithbuttonsComponent, RouterOutlet],
  templateUrl: './shop-configuration.component.html',
  styleUrl: './shop-configuration.component.scss',
})
export class ShopConfigurationComponent implements OnInit {
  private readonly storeService = inject(StoreService);
  readonly state = inject(ShopConfigurationStateService);
  readonly isLoading = signal(false);
  readonly loadingError = signal('');

  ngOnInit(): void {
    this.loadStoreData();
  }

  loadStoreData(): void {
    const storeId = this.storeService.getStoreId();
    if (!storeId) {
      this.loadingError.set('No store ID found. Please register your store first.');
      return;
    }

    this.isLoading.set(true);
    this.loadingError.set('');

    console.log('Loading store data for store ID:', storeId);
    setTimeout(() => {
      this.isLoading.set(false);
      this.state.storeData.set({
        category: { id: 'restaurants', title: 'Restaurants & Food' },
        categoryDetails: {},
        documents: {},
        operations: {},
        paymentSettings: {},
      });
      this.state.selectedCategory.set(this.state.storeData().category);
    }, 500);
  }
}
