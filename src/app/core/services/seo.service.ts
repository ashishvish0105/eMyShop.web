import { DestroyRef, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { parseSeoRouteData } from '../../modules/support/support-page.model';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.applyRouteSeo());
  }

  private applyRouteSeo(): void {
    let route = this.router.routerState.snapshot.root;

    while (route.firstChild) {
      route = route.firstChild;
    }

    const seo = parseSeoRouteData(route.data)?.seo;

    if (!seo) {
      this.meta.removeTag('name="description"');
      return;
    }

    this.title.setTitle(seo.title);
    this.meta.updateTag({
      name: 'description',
      content: seo.description,
    });
  }
}
