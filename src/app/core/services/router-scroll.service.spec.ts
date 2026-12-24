import { DOCUMENT } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterScrollService } from './router-scroll.service';

@Component({
  standalone: true,
  template: ''
})
class TestRouteComponent {}

describe('RouterScrollService', () => {
  let document: Document;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'product', component: TestRouteComponent }
        ]),
        RouterScrollService
      ]
    });

    document = TestBed.inject(DOCUMENT);
    router = TestBed.inject(Router);
    TestBed.inject(RouterScrollService);
  });

  afterEach(() => {
    document.querySelector('.eMy-layout-display-container')?.remove();
  });

  it('resets an identified custom scroll container after navigation', async () => {
    const container = document.createElement('div');
    container.className = 'eMy-layout-display-container';
    container.scrollTop = 450;
    document.body.appendChild(container);

    await router.navigateByUrl('/product');

    expect(container.scrollTop).toBe(0);
  });

  it('does not reset a custom container for fragment navigation', async () => {
    const container = document.createElement('div');
    container.className = 'eMy-layout-display-container';
    container.scrollTop = 450;
    document.body.appendChild(container);

    await router.navigateByUrl('/product#details');

    expect(container.scrollTop).toBe(450);
  });
});
