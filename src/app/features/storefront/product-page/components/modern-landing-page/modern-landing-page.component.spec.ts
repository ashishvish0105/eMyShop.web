import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModernLandingPageComponent } from './modern-landing-page.component';

describe('ModernLandingPageComponent', () => {
  let component: ModernLandingPageComponent;
  let fixture: ComponentFixture<ModernLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModernLandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModernLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
