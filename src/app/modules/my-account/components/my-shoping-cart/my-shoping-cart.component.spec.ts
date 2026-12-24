import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyShopingCartComponent } from './my-shoping-cart.component';

describe('MyShopingCartComponent', () => {
  let component: MyShopingCartComponent;
  let fixture: ComponentFixture<MyShopingCartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyShopingCartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyShopingCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate the initial subtotal and tax', () => {
    expect(component.subtotal()).toBe(452);
    expect(component.tax()).toBeCloseTo(36.16, 2);
    expect(component.total()).toBeCloseTo(488.16, 2);
  });

  it('should update quantity and totals', () => {
    component.increaseQuantity('ems-afr-01');

    expect(component.items()[0].quantity).toBe(2);
    expect(component.subtotal()).toBe(581);
  });

  it('should apply the Gold VIP discount', () => {
    component.promoForm.controls.code.setValue('VIPGOLD15');
    component.applyPromo();

    expect(component.discountRate()).toBe(0.15);
    expect(component.promoStatus()).toBe('success');
    expect(component.total()).toBeCloseTo(414.936, 3);
  });
});
