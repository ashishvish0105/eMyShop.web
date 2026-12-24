import { Component, inject, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { LocalStarageService } from '../../../../../core/Comman/local-starage.service';
import { StoreService } from '../../../../../core/services/store.service';

@Component({
  selector: 'app-side-bar-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './side-bar-header.component.html',
  styleUrl: './side-bar-header.component.scss',
})
export class SideBarHeaderComponent implements OnInit {
  private readonly router = inject(Router);
  activeItemName = 'dashboard';
  activeShopConfigSection = '';
  isShopConfigExpanded = false;
  isSideNavBarOpen = true;
  private localStarageService = inject(LocalStarageService)
  private storeService = inject(StoreService)
  navItems: INavItem[] = [
    { routerLink: 'dashboard', name: 'Dashboard', icon: 'dashboard' },
    { routerLink: 'orders', name: 'Orders', icon: 'shopping_bag' },
    { routerLink: 'products', name: 'Products', icon: 'inventory_2' },
    { routerLink: 'shop-configuration', name: 'Shop Configuration', icon: 'settings' },
    { routerLink: 'customers', name: 'Customers', icon: 'group' },
    // { routerLink: 'analytics', name: 'Analytics', icon: 'monitoring' },
    // { routerLink: 'marketing', name: 'Marketing', icon: 'campaign' },
    // { routerLink: 'integrations', name: 'Integrations', icon: 'hub' },
  ];
  readonly shopConfigItems: IShopConfigItem[] = [
    { route: 'category-details', name: 'Category Details' },
    { route: 'images-documents', name: 'Images & Documents' },
    { route: 'business-operations', name: 'Business Operations' },
    { route: 'delivery-service-areas', name: 'Delivery & Service Areas' },
    { route: 'payment-settings', name: 'Payment Settings' },
  ];

  ngOnInit(): void {
    this.updateActiveRoute(this.router.url);
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.updateActiveRoute(event.urlAfterRedirects);
      }
    });
  }

  activeMenuItem(urlName: string, event?: Event) {
    if (urlName === 'shop-configuration') {
      if (this.activeItemName === 'shop-configuration') {
        event?.preventDefault();
        this.isShopConfigExpanded = !this.isShopConfigExpanded;
        return;
      }
    }
  }

  private updateActiveRoute(url: string): void {
    const shopConfigMatch = url.match(/\/seller-Account\/shop-configuration(?:\/([^/?#]+))?/);

    if (shopConfigMatch) {
      this.activeItemName = 'shop-configuration';
      this.activeShopConfigSection = shopConfigMatch[1] ?? 'category-details';
      this.isShopConfigExpanded = true;
      return;
    }

    const activeItem = this.navItems.find((item) =>
      url.includes(`/seller-Account/${item.routerLink}`)
    );
    this.activeItemName = activeItem?.routerLink ?? '';
  }
  toggleSideNavBar() {
    console.log("toggleSideNavBar called");
    this.isSideNavBarOpen = !this.isSideNavBarOpen;

  }

  userLogOute() {
    localStorage.removeItem('CurrentUser');
    localStorage.removeItem('UserRegister');
    this.storeService.clearStoreId();
    this.router.navigateByUrl('/');
    this.localStarageService.clearLocalStorage();
  }

}
export interface INavItem {
  name: string;
  icon: string;
  active?: boolean;
  routerLink: string;
}

export interface IShopConfigItem {
  name: string;
  route: string;
}
