import { inject, Injectable } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  COMMON_SHOP_FIELDS,
  SHOP_CATEGORY_CONFIGS,
  ShopCategoryConfig,
  ShopRegistrationField
} from '../config/shop-category-registration.config';

@Injectable({ providedIn: 'root' })
export class ShopCategoryFormService {
  private readonly fb = inject(FormBuilder);

  getCategoryConfig(categoryId: string): ShopCategoryConfig | null {
    return SHOP_CATEGORY_CONFIGS.find(config => config.categoryId === categoryId) ?? null;
  }

  createCategoryForm(categoryId: string, enforceRequiredValidators = true): FormGroup | null {
    const config = this.getCategoryConfig(categoryId);
    if (!config) {
      return null;
    }

    const controls: Record<string, AbstractControl> = {};
    const fields = [...COMMON_SHOP_FIELDS, ...config.fields];

    for (const field of fields) {
      const validators = enforceRequiredValidators && field.required
        ? [Validators.required]
        : [];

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

    return this.fb.group(controls);
  }

  isCategoryFieldVisible(form: FormGroup, field: ShopRegistrationField): boolean {
    if (!field.conditionalOn) {
      return true;
    }

    const [key, expectedValue] = field.conditionalOn.split(':');
    const actualValue = form.controls[key]?.value;

    return expectedValue === undefined
      ? !!actualValue
      : String(actualValue) === expectedValue;
  }

  toggleCategoryOption(form: FormGroup, field: ShopRegistrationField, option: string): void {
    const control = form.controls[field.key];
    if (!control) {
      return;
    }

    const selected = Array.isArray(control.value) ? [...control.value] : [];
    const index = selected.indexOf(option);
    if (index >= 0) {
      selected.splice(index, 1);
    } else {
      selected.push(option);
    }

    control.setValue(selected);
    control.markAsDirty();
  }

  isCategoryOptionSelected(form: FormGroup, field: ShopRegistrationField, option: string): boolean {
    const value = form.controls[field.key]?.value;
    return Array.isArray(value) && value.includes(option);
  }
}
