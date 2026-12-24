import { Component, input, output, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { COMMON_SHOP_FIELDS, SHOP_CATEGORY_CONFIGS, ShopCategoryConfig, ShopRegistrationField } from '../../../../../modules/create-store/components/registration-modal/components/four-stap-register-store/store-category-registration.config';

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
    const config = SHOP_CATEGORY_CONFIGS.find(
      (item: ShopCategoryConfig) => item.categoryId === categoryId
    );

    if (!config) return;

    // Combine common and category-specific fields
    const allFields = [
      ...COMMON_SHOP_FIELDS,
      ...config.fields
    ];

    const controls: Record<string, any> = {};

    for (const field of allFields) {
      const validators = field.required ? [] : [];

      if (field.type === 'number') {
        controls[field.key] = this.fb.control<number | null>(null, validators);
      } else if (field.type === 'multiselect') {
        controls[field.key] = this.fb.control<string[]>([], validators);
      } else if (field.type === 'toggle' || field.type === 'checkbox') {
        controls[field.key] = this.fb.control(false);
      } else {
        controls[field.key] = this.fb.control('', validators);
      }
    }

    const parentForm = this.form();
    Object.keys(controls).forEach(key => {
      if (!parentForm.contains(key)) {
        parentForm.addControl(key, controls[key]);
      }
    });

    this.activeCategoryConfig.set(config);
  }

  isCategoryFieldVisible(field: ShopRegistrationField): boolean {
    if (!field.conditionalOn) return true;

    const [key, expectedValue] = field.conditionalOn.split(':');
    const actualValue = this.form().controls[key as string]?.value;

    if (expectedValue === undefined) {
      return !!actualValue;
    }

    return String(actualValue) === expectedValue;
  }

  toggleCategoryOption(field: ShopRegistrationField, option: string): void {
    const control = this.form().controls[field.key as string];
    const selected = Array.isArray(control?.value) ? [...control.value] : [];
    const index = selected.indexOf(option);
    if (index >= 0) selected.splice(index, 1);
    else selected.push(option);
    control.setValue(selected);
    control.markAsDirty();
  }

  isCategoryOptionSelected(field: ShopRegistrationField, option: string): boolean {
    const value = this.form().controls[field.key as string]?.value;
    return Array.isArray(value) && value.includes(option);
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
