import { Component, inject, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  registerClick = output<void>();
  readonly menuOpen = signal(false);
  readonly showLandingNavigation = signal(false);
  private readonly router = inject(Router);

  constructor() {
    this.showLandingNavigation.set(this.isLandingRoute(this.router.url));

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.showLandingNavigation.set(this.isLandingRoute(event.urlAfterRedirects));
        this.menuOpen.set(false);
      });
  }

  toggleMenu(): void {
    this.menuOpen.update(isOpen => !isOpen);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  openRegister(): void {
    this.registerClick.emit();
    this.closeMenu();
  }

  private isLandingRoute(url: string): boolean {
    const path = url.split(/[?#]/, 1)[0].replace(/\/+$/, '');
    return path === '/store/leading';
  }
}
