import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FourStapRegisterStoreComponent } from './four-stap-register-store.component';

describe('FourStapRegisterStoreComponent', () => {
  let component: FourStapRegisterStoreComponent;
  let fixture: ComponentFixture<FourStapRegisterStoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FourStapRegisterStoreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FourStapRegisterStoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
