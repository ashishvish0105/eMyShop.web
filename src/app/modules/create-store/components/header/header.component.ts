
import {
  Component,
  inject,
  output,
  signal
} from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  NavigationEnd,
  Router,
  RouterLink
} from '@angular/router';

import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  // Existing output
  registerClick = output<void>();

  // New outputs
  saveDraftClick = output<void>();
  supportClick = output<void>();
  notificationClick = output<void>();
  exitSetupClick = output<void>();
  profileClick = output<void>();

  // Existing signals
  readonly menuOpen = signal(false);
  readonly showLandingNavigation = signal(false);

  // Header signals
  readonly draftStatus = signal('Draft autosaved just now');

  readonly hasUnreadNotifications = signal(true);

  readonly profileImage = signal<string | null>(null);

  readonly profileInitials = signal('JD');

  private readonly router = inject(Router);

  constructor() {

    this.showLandingNavigation.set(
      this.isLandingRoute(this.router.url)
    );

    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd =>
            event instanceof NavigationEnd
        ),
        takeUntilDestroyed()
      )
      .subscribe((event) => {

        this.showLandingNavigation.set(
          this.isLandingRoute(event.urlAfterRedirects)
        );

        this.menuOpen.set(false);

      });
  }

  // Mobile navigation

  toggleMenu(): void {
    this.menuOpen.update(isOpen => !isOpen);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  // Registration

  openRegister(): void {
    this.registerClick.emit();
    this.closeMenu();
  }

  // Save Draft

  saveDraft(): void {
    this.saveDraftClick.emit();
  }

  // Support & Documentation

  openSupport(): void {
    this.supportClick.emit();
  }

  // Notifications

  openNotifications(): void {
    this.hasUnreadNotifications.set(false);
    this.notificationClick.emit();
  }

  // Exit Setup

  exitSetup(): void {
    this.exitSetupClick.emit();
  }

  // User Profile

  openProfile(): void {
    this.profileClick.emit();
  }

  // Route detection

  private isLandingRoute(url: string): boolean {

    const path = url
      .split(/[?#]/, 1)[0]
      .replace(/\/+$/, '');

    return path === '/store/leading';
  }
}
