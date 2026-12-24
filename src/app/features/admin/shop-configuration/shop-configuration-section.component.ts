import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoryDetailsComponent, StoreCategory } from './components/category-details/category-details.component';
import { ShopImagesDocumentsComponent } from './components/shop-images-documents/shop-images-documents.component';
import { BusinessOperationsComponent } from './components/business-operations/business-operations.component';
import { PaymentSettingsComponent } from './components/payment-settings/payment-settings.component';
import { ShopConfigurationStateService } from './shop-configuration-state.service';

@Component({
  selector: 'app-shop-configuration-section',
  standalone: true,
  imports: [
    CategoryDetailsComponent,
    ShopImagesDocumentsComponent,
    BusinessOperationsComponent,
    PaymentSettingsComponent,
  ],
  templateUrl: './shop-configuration-section.component.html',
})
export class ShopConfigurationSectionComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  readonly state = inject(ShopConfigurationStateService);
  readonly activeSection = signal('category-details');

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.activeSection.set(String(data['section'] ?? 'category-details'));
    });
  }

  onCategorySelected(category: StoreCategory): void {
    this.state.selectedCategory.set(category);
  }

  saveSection(section: string, data: any): void {
    this.state.saveSection(section, data);
  }
}
