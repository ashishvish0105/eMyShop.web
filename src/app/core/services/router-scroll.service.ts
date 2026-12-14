import { DestroyRef, Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RouterScrollService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(event => {
      this.resetCustomScrollContainers(event);
    });
  }

  private resetCustomScrollContainers(event: NavigationEnd): void {
    if (event.urlAfterRedirects.includes('#')) {
      return;
    }

    const container = this.document.querySelector<HTMLElement>(
      '.eMy-layout-display-container'
    );

    if (container) {
      container.scrollTop = 0;
    }
  }
}
