import { Component, input, output, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  ShopCategoryConfig,
  ShopRegistrationField
} from '../../../../../shared/config/shop-category-registration.config';
import { ShopCategoryFormService } from '../../../../../shared/services/shop-category-form.service';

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
  selector: 'app-category-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.scss'
})
export class CategoryDetailsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly categoryFormService = inject(ShopCategoryFormService);

  readonly selectedCategory = input<StoreCategory | null>(null);
  readonly form = input<FormGroup>(this.fb.group({}));
  readonly categorySelected = output<StoreCategory>();
  readonly save = output<any>();

  activeCategoryConfig = signal<ShopCategoryConfig | null>(null as ShopCategoryConfig | null);

  ngOnInit(): void {
    if (this.selectedCategory()) {
      this.buildCategoryForm(this.selectedCategory()!.id);
    }
  }

  private buildCategoryForm(categoryId: string): void {
    const config = this.categoryFormService.getCategoryConfig(categoryId);
    if (!config) return;

    const categoryForm = this.categoryFormService.createCategoryForm(categoryId, false);
    if (!categoryForm) return;

    const parentForm = this.form();
    Object.keys(categoryForm.controls).forEach(key => {
      if (!parentForm.contains(key)) {
        parentForm.addControl(key, categoryForm.controls[key]);
      }
    });

    this.activeCategoryConfig.set(config);
  }

  isCategoryFieldVisible(field: ShopRegistrationField): boolean {
    return this.categoryFormService.isCategoryFieldVisible(this.form(), field);
  }

  toggleCategoryOption(field: ShopRegistrationField, option: string): void {
    this.categoryFormService.toggleCategoryOption(this.form(), field, option);
  }

  isCategoryOptionSelected(field: ShopRegistrationField, option: string): boolean {
    return this.categoryFormService.isCategoryOptionSelected(this.form(), field, option);
  }

  displayCategoryValue(value: unknown): string {
    if (value === true) return 'Enabled';
    if (value === false) return 'Disabled';
    if (Array.isArray(value)) return value.length ? value.join(', ') : 'N/A';
    if (value === null || value === undefined || value === '') return 'N/A';
    return String(value);
  }

  onSave(): void {
    if (this.form().invalid) {
      this.form().markAllAsTouched();
      return;
    }
    this.save.emit(this.form().getRawValue());
  }
}
