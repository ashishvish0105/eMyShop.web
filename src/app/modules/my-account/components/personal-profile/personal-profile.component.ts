
import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { SnackbarService } from '../../../../shared/services/snackbar.service';

type NotificationKey =
  | 'email'
  | 'sms'
  | 'whatsapp'
  | 'orderUpdates'
  | 'promotions';

export interface CustomerProfile {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  mobile: string;
  gender: string;
  dateOfBirth: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  membershipEnabled: boolean;
  membershipLevel: string;
  loyaltyPoints: number;
  nextTierPoints: number;
  nextTier: string;
  nextReward: string;
  customerId: string;
  memberSince: string;
  lastLogin: string;
  accountStatus: string;
}

@Component({
  selector: 'app-personal-profile',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './personal-profile.component.html',
  styleUrl: './personal-profile.component.scss'
})
export class PersonalProfileComponent implements OnInit {

  private fb = inject(FormBuilder);
  private snackbarService = inject(SnackbarService);

  isEditing = false;

  profileForm!: FormGroup;
  preferencesForm!: FormGroup;
  notificationForm!: FormGroup;

  profile: CustomerProfile = {
    firstName: 'Ashish',
    lastName: 'Vishwakarma',
    username: 'ashish',
    email: 'ashish@example.com',
    mobile: '+91 98765 43210',
    gender: '',
    dateOfBirth: '',
    emailVerified: false,
    mobileVerified: false,
    membershipEnabled: false,
    membershipLevel: 'Standard',
    loyaltyPoints: 0,
    nextTierPoints: 500,
    nextTier: 'Silver',
    nextReward: 'Rewards and benefits will appear here when available.',
    customerId: 'EMY-000001',
    memberSince: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
    accountStatus: 'Active',
  };

  preferences = {
    language: 'English',
    currency: 'INR',
    timezone: 'Asia/Kolkata'
  };

  stats = {
    activeOrders: 0,
    wishlistItems: 0,
    cartItems: 0
  };

  notifications: Record<NotificationKey, boolean> = {
    email: true,
    sms: true,
    whatsapp: false,
    orderUpdates: true,
    promotions: false
  };

  readonly notificationOptions: Array<{
    key: NotificationKey;
    icon: string;
    title: string;
    description: string;
  }> = [
    {
      key: 'email',
      icon: 'fa-solid fa-envelope',
      title: 'Email Notifications',
      description: 'Receive order confirmations, invoices and important account information by email.'
    },
    {
      key: 'sms',
      icon: 'fa-solid fa-comment-sms',
      title: 'SMS Notifications',
      description: 'Get important payment, shipment and delivery updates through SMS.'
    },
    {
      key: 'whatsapp',
      icon: 'fa-brands fa-whatsapp',
      title: 'WhatsApp Notifications',
      description: 'Receive order updates and support messages through WhatsApp.'
    },
    {
      key: 'orderUpdates',
      icon: 'fa-solid fa-truck-fast',
      title: 'Order & Delivery Updates',
      description: 'Stay informed when an order is confirmed, packed, shipped or delivered.'
    },
    {
      key: 'promotions',
      icon: 'fa-solid fa-bullhorn',
      title: 'Promotional Notifications',
      description: 'Discover exclusive offers, seasonal discounts and new arrivals.'
    }
  ];

  ngOnInit(): void {
    this.initializeForms();
  }

  get fullName(): string {
    return `${this.profile.firstName} ${this.profile.lastName}`.trim();
  }

  get initials(): string {
    return (
      this.profile.firstName.charAt(0) +
      this.profile.lastName.charAt(0)
    ).toUpperCase();
  }

  get loyaltyProgress(): number {
    if (this.profile.nextTierPoints <= 0) {
      return 0;
    }

    return Math.min(
      100,
      Math.round(
        (this.profile.loyaltyPoints / this.profile.nextTierPoints) * 100
      )
    );
  }

  initializeForms(): void {
    this.profileForm = this.fb.group({
      firstName: [
        this.profile.firstName,
        [Validators.required, Validators.maxLength(50)]
      ],
      lastName: [
        this.profile.lastName,
        [Validators.required, Validators.maxLength(50)]
      ],
      email: [
        this.profile.email,
        [Validators.required, Validators.email]
      ],
      mobile: [
        this.profile.mobile,
        [
          Validators.required,
          Validators.pattern(/^\+?[0-9\s-]{10,18}$/)
        ]
      ],
      gender: [this.profile.gender],
      dateOfBirth: [this.profile.dateOfBirth]
    });

    this.preferencesForm = this.fb.group({
      language: [
        this.preferences.language,
        Validators.required
      ],
      currency: [
        this.preferences.currency,
        Validators.required
      ],
      timezone: [
        { value: this.preferences.timezone, disabled: true }
      ]
    });

    this.notificationForm = this.fb.group({
      email: [this.notifications.email],
      sms: [this.notifications.sms],
      whatsapp: [this.notifications.whatsapp],
      orderUpdates: [this.notifications.orderUpdates],
      promotions: [this.notifications.promotions]
    });

    this.setProfileEditing(false);
  }

  setProfileEditing(editing: boolean): void {
    this.isEditing = editing;

    if (editing) {
      this.profileForm.enable();
    } else {
      this.profileForm.disable();
    }
  }

  editProfile(): void {
    this.setProfileEditing(true);
  }

  cancelEdit(): void {
    this.profileForm.reset({
      firstName: this.profile.firstName,
      lastName: this.profile.lastName,
      email: this.profile.email,
      mobile: this.profile.mobile,
      gender: this.profile.gender,
      dateOfBirth: this.profile.dateOfBirth
    });

    this.setProfileEditing(false);
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.showToast('Please complete all required profile fields.');
      return;
    }

    const formData = this.profileForm.getRawValue();

    this.profile = {
      ...this.profile,
      ...formData
    };

    // TODO: Send updated profile to your .NET API.

    this.setProfileEditing(false);
    this.showToast('Profile updated successfully.');
  }

  savePreferences(): void {
    if (
      this.preferencesForm.invalid ||
      this.notificationForm.invalid
    ) {
      this.preferencesForm.markAllAsTouched();
      this.notificationForm.markAllAsTouched();
      return;
    }

    this.preferences = {
      ...this.preferences,
      ...this.preferencesForm.getRawValue()
    };

    this.notifications = {
      ...this.notifications,
      ...this.notificationForm.getRawValue()
    };

    // TODO: Persist preferences and notifications through your API.

    this.showToast('Your preferences have been saved.');
  }


  async copyCustomerId(): Promise<void> {
    try {
      await navigator.clipboard.writeText(
        this.profile.customerId
      );

      this.showToast('Customer ID copied.');
    } catch {
      this.showToast(
        `Customer ID: ${this.profile.customerId}`
      );
    }
  }

  private showToast(message: string): void {
    this.snackbarService.success(message);
  }
}
