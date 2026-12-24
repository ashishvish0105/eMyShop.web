import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { FourStapRegisterStoreComponent } from './four-stap-register-store.component';

describe('FourStapRegisterStoreComponent', () => {
  let component: FourStapRegisterStoreComponent;
  let fixture: ComponentFixture<FourStapRegisterStoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FourStapRegisterStoreComponent],
      providers: [provideHttpClient()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FourStapRegisterStoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should build electronics-specific fields', () => {
    const category = component.categories.find(item => item.id === 'electronics');
    expect(category).toBeTruthy();
    component.selectCategory(category!);
    expect(component.categoryForm.controls['subcategory']).toBeTruthy();
    expect(component.categoryForm.controls['repairServices']).toBeTruthy();
  });

  it('should switch category fields when category changes', () => {
    const fashion = component.categories.find(item => item.id === 'fashion');
    component.selectCategory(fashion!);
    expect(component.categoryForm.controls['targetAudience']).toBeTruthy();
    expect(component.categoryForm.controls['repairServices']).toBeUndefined();
  });

  it('should require at least one payment method', () => {
    component.paymentForm.patchValue({ cash: false, card: false, upi: false, wallet: false });
    expect(component.paymentCount).toBe(0);
  });
});
