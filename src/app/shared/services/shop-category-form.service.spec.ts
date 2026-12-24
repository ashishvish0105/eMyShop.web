import { TestBed } from '@angular/core/testing';
import { ShopCategoryFormService } from './shop-category-form.service';
import {
  COMMON_SHOP_FIELDS,
  SHOP_CATEGORY_CONFIGS
} from '../config/shop-category-registration.config';

describe('ShopCategoryFormService', () => {
  let service: ShopCategoryFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShopCategoryFormService);
  });

  it('creates category controls with required validation', () => {
    const form = service.createCategoryForm('restaurants');
    const cuisines = form?.controls['cuisines'];

    expect(form).not.toBeNull();
    expect(cuisines?.hasError('required')).toBeTrue();
    cuisines?.setValue(['Gujarati']);
    expect(cuisines?.valid).toBeTrue();
  });

  it('can preserve the non-required Admin configuration behavior', () => {
    const form = service.createCategoryForm('restaurants', false);
    const cuisines = form?.controls['cuisines'];

    cuisines?.setValue([]);
    expect(cuisines?.valid).toBeTrue();
  });

  it('shares conditional visibility and option toggling', () => {
    const form = service.createCategoryForm('restaurants');
    const deliveryArea = COMMON_SHOP_FIELDS.find(field => field.key === 'deliveryArea');
    const cuisinesField = SHOP_CATEGORY_CONFIGS
      .find(config => config.categoryId === 'restaurants')
      ?.fields.find(field => field.key === 'cuisines');

    expect(form).not.toBeNull();
    expect(deliveryArea).toBeDefined();
    expect(cuisinesField).toBeDefined();

    form?.controls['deliveryAvailable'].setValue(true);
    expect(service.isCategoryFieldVisible(form!, deliveryArea!)).toBeTrue();

    service.toggleCategoryOption(form!, cuisinesField!, 'Gujarati');
    expect(service.isCategoryOptionSelected(form!, cuisinesField!, 'Gujarati')).toBeTrue();
  });
});
