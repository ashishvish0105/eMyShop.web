import { A11yModule } from '@angular/cdk/a11y';
import { Component, ElementRef, HostListener, inject, OnInit, ViewChild } from '@angular/core';
import { logintype } from '../../../../../constVariable/user.const';
import { localStorageObjName } from '../../../../../constVariable/localStorageObjName.const';
import { LocalStarageService } from '../../../../../core/Comman/local-starage.service';
import { Router, RouterLink } from '@angular/router';
import { JwtDecodeService } from '../../../../../core/Comman/Jwt-decode.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [A11yModule, CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
    isUserLoggedIn: boolean = false;
    logoName: string = 'eMyshop';
    @ViewChild('headerScroll') headerScroll!: ElementRef;
    @ViewChild('viewProfileLoginDetail') viewProfileLoginDetail!: ElementRef;
    isProfileModelOpen: boolean = false;
    activeItemName: string = '';
      activeMenu = 'Personal Profile';
    isMobileMenuOpen: boolean = false;

    userDetail: UserDetailModel = {
      userName: 'ashish0111',
      userRoll: 'Devloper',
    };

    private routes = inject(Router);
    private localStarageService = inject(LocalStarageService);
    private JwtDecodeService = inject(JwtDecodeService);

    menuNameList: any = [
      {
        menuId: 1,
        menuName: 'Product',
        routerLink: 'product',
         access: logintype.customer,
      },
      {
        menuId: 2,
        menuName: 'News Feed',
        routerLink: 'newsFeed',
         access: logintype.customer,
      },
      {
        menuId: 3,
        menuName: 'Contact',
        routerLink: 'contactUs',
         access: logintype.customer,
      },
    ];

    menuSections: MenuSection[] = [
  {
    title: 'My Account',
    items: [
      { name: 'Personal Profile', routerLink: '/account/profile', icon: 'fa-regular fa-user' },
      { name: 'My Orders', routerLink: '/account/orders', icon: 'fa-solid fa-bag-shopping', badge: '3 Active' },
      { name: 'Wishlist', routerLink: '/account/wishlist', icon: 'fa-regular fa-heart', badge: '12' },
      { name: 'Saved Addresses', routerLink: '/account/save-address', icon: 'fa-solid fa-location-dot' },
      { name: 'Payment Methods', routerLink: '/account/payments', icon: 'fa-regular fa-credit-card' }
    ]
  },
  {
    title: 'Shopping & Orders',
    items: [
      { name: 'Shopping Cart', routerLink: '/cart', icon: 'fa-solid fa-cart-shopping', badge: '4 Items' },
      { name: 'Track Orders', routerLink: '/account/tracking', icon: 'fa-solid fa-truck-fast' },
      { name: 'Returns & Refunds', routerLink: '/account/returns', icon: 'fa-solid fa-rotate-left' },
      { name: 'Coupons & Offers', routerLink: '/offers', icon: 'fa-solid fa-tags', badge: '2 New!' }
    ]
  },
  {
    title: 'Preferences & Support',
    items: [
      { name: 'Notifications', routerLink: '/account/notifications', icon: 'fa-regular fa-bell' },
      { name: 'Customer Support', routerLink: '/support', icon: 'fa-solid fa-headset' },
      { name: 'Account Settings', routerLink: '/account/settings', icon: 'fa-solid fa-gear' }
    ]
  }
];

  constructor(private _LocalStarageService:LocalStarageService) {}

  ngOnInit() {
    const userRoles: unknown = this._LocalStarageService.getObjLocalStorage(
      localStorageObjName.userRoles,
    );
    const legacyUser = this._LocalStarageService.getObjLocalStorage(
      localStorageObjName.currentUserObj,
    );
    const loginType = Array.isArray(userRoles)
      && userRoles.some(
        (role): role is string =>
          typeof role === 'string' && role.toLowerCase() === logintype.customer,
      )
      ? logintype.customer
      : legacyUser?.loginType;

    switch (loginType) {
      case logintype.seller:
        this.menuNameList.filter((menu: any) => {
          if (menu.access === logintype.seller) {
            return menu;
          }
        });
        break;
      case logintype.customer:
        this.menuNameList.filter((menu: any) => {
          if (menu.access === logintype.customer) {
            return menu;
          }
        });
    }

    const decodedToken = this.localStarageService.getObjLocalStorage(localStorageObjName.accessToken);
    const currentUser = this.JwtDecodeService.getDecodedToken(decodedToken);

    if(currentUser){
        this.userDetail.userName = currentUser.email;
        this.userDetail.userRoll = currentUser.role;
        this.isUserLoggedIn = true;
      }
  }

  userLogOute(isUserLoggedIn:boolean) {
    if(isUserLoggedIn){
    localStorage.removeItem('CurrentUser');
    localStorage.removeItem('UserRegister');

    this.isUserLoggedIn = false;
    this.isProfileModelOpen = false;

    this.localStarageService.clearLocalStorage();

    this.routes.navigateByUrl('/');
    }else{
        this.isProfileModelOpen = false;
        this.routes.navigateByUrl('/login');
    }

  }

  activeMenuItem(urlName: string) {
    this.activeItemName = urlName;
    this.routes.navigateByUrl('/' + urlName);
  }

  toggleProfileDetail() {
    this.isProfileModelOpen = !this.isProfileModelOpen;
  }

  handleAccountButtonClick(): void {
    if (typeof window !== 'undefined' && window.innerWidth >= 1200) {
      this.routes.navigateByUrl(
        this.isUserLoggedIn ? '/account/profile' : '/login',
      );
      return;
    }

    this.toggleProfileDetail();
  }

  closeProfileDetail(): void {
    this.isProfileModelOpen = false;
  }

  @HostListener('document:keydown.escape')
  closeProfileOnEscape(): void {
    this.closeProfileDetail();
  }

  @HostListener('window:resize')
  closeProfileOnDesktop(): void {
    if (typeof window !== 'undefined' && window.innerWidth >= 1200) {
      this.closeProfileDetail();
    }
  }

  selectMenu(menu: string, routerLink: string): void {
    this.activeMenu = menu;
    this.isProfileModelOpen = false;
    this.routes.navigateByUrl(routerLink);
  }
}

export interface UserDetailModel {
  userName: string;
  userRoll: string;
}


interface Category {
  title: string;
  link: string;
  className: string;
  image: string;
}

interface MenuItem {
  routerLink: string;
  name: string;
  icon: string;
  badge?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}
