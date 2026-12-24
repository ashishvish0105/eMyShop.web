import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

interface RegistrationSuccessData {
  shopName?: string;
  categoryName?: string;
  registrationId?: string;
}

@Component({
  selector: 'app-registration-success',
  standalone: true,
  imports: [],
  templateUrl: './registration-success.component.html',
  styleUrl: './registration-success.component.scss'
})
export class RegistrationSuccessComponent {
  private readonly router = inject(Router);
  private readonly storageKey = 'emyshop.registration-success';

  readonly shopName = signal('');
  readonly categoryName = signal('');
  readonly registrationId = signal('');
  readonly hasRegistrationData = signal(false);

  readonly benefits = [
    {
      icon: 'fa-solid fa-earth-americas',
      title: 'Online Presence',
      description: 'Bring your local shop online.',
      detail: 'Let more customers discover your business.'
    },
    {
      icon: 'fa-solid fa-users',
      title: 'Customer Reach',
      description: 'Connect with neighborhood customers.',
      detail: 'Increase your shop\'s visibility.'
    },
    {
      icon: 'fa-solid fa-chart-line',
      title: 'Business Growth',
      description: 'Manage your shop digitally.',
      detail: 'Build a stronger and more successful business.'
    }
  ];

  constructor() {
    const stateData = this.readStateData();
    const storedData = this.readStoredData();
    const data = stateData.shopName || stateData.categoryName || stateData.registrationId
      ? stateData
      : storedData;

    this.shopName.set(data.shopName?.trim() ?? '');
    this.categoryName.set(data.categoryName?.trim() ?? '');
    this.registrationId.set(data.registrationId?.trim() ?? '');
    this.hasRegistrationData.set(Boolean(data.shopName || data.categoryName || data.registrationId));
  }

  goToDashboard(): void {
    void this.router.navigate(['/seller-Account/dashboard']).then(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  }

  returnToRegistration(): void {
    void this.router.navigate(['/store/create']);
  }

  private readStateData(): RegistrationSuccessData {
    if (typeof window === 'undefined') {
      return {};
    }
    const state = history.state as {
      registrationSuccess?: RegistrationSuccessData;
    } | undefined;
    return state?.registrationSuccess ?? {};
  }

  private readStoredData(): RegistrationSuccessData {
    if (typeof window === 'undefined') {
      return {};
    }
    try {
      const value = sessionStorage.getItem(this.storageKey);
      return value ? JSON.parse(value) as RegistrationSuccessData : {};
    } catch {
      return {};
    }
  }
}
