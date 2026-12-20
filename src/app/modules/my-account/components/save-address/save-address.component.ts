import { Component, computed, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

type AddressLabel = 'Home' | 'Work' | 'Other';
type DefaultType = 'shipping' | 'billing';

export interface SavedAddress {
  id: number;
  label: AddressLabel;
  displayName: string;
  fullName: string;
  phone: string;
  building: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  landmark: string;
  company: string;
  instructions: string;
  defaultShipping: boolean;
  defaultBilling: boolean;
  verified: boolean;
  secondary?: boolean;
}

interface ToastState {
  title: string;
  message: string;
  success: boolean;
}

@Component({
  selector: 'app-save-address',
  standalone: true,
  imports: [ReactiveFormsModule, SectionTitleComponent],
  templateUrl: './save-address.component.html',
  styleUrl: './save-address.component.scss'
})
export class SaveAddressComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private toastTimer?: ReturnType<typeof setTimeout>;

  get PageDetails(): {
    Title: string;
    Description: string;
    badge: string;
  } {
    return {
      Title: 'Saved Addresses',
      Description:
        'Manage your delivery and billing addresses for fast and seamless checkout. Set default locations to activate one-click order fulfillment.',
      badge: `${this.addressCount()} Locations`
    };
  }

  readonly addresses = signal<SavedAddress[]>([
    {
      id: 1,
      label: 'Home',
      displayName: 'Home',
      fullName: 'Ashish Sharma',
      phone: '+1 (555) 234-8901',
      building: 'Apt 4B, The Grandview Heights',
      street: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'Oregon',
      zip: '97477',
      country: 'United States',
      landmark: 'Near Centennial Park & Sunset Blvd',
      company: '',
      instructions:
        'Please leave package behind the potted plant on front porch if not answering door bell.',
      defaultShipping: true,
      defaultBilling: true,
      verified: true
    },
    {
      id: 2,
      label: 'Work',
      displayName: 'Work',
      fullName: 'Ashish Sharma',
      phone: '+1 (555) 890-4122 (Ext. 402)',
      building: 'Suite 1200, 14th Floor, Innovation Tower',
      street: '100 Tech Way',
      city: 'San Francisco',
      state: 'California',
      zip: '94105',
      country: 'United States',
      landmark: 'Opposite Salesforce Transit Center',
      company: 'Apex Global Technologies LLC',
      instructions:
        'Leave at front security reception desk. Requires sign-off by receptionist.',
      defaultShipping: false,
      defaultBilling: false,
      verified: false
    },
    {
      id: 3,
      label: 'Other',
      displayName: 'Vacation / Parents',
      fullName: 'Sunita Sharma',
      phone: '+1 (555) 712-3390',
      building: 'House #18, Whispering Pines Lane',
      street: '',
      city: 'Boulder',
      state: 'Colorado',
      zip: '80302',
      country: 'United States',
      landmark: 'Next to Chautauqua Trailhead',
      company: '',
      instructions:
        'Drive up private gravel road, leave at side enclosed garage entry.',
      defaultShipping: false,
      defaultBilling: false,
      verified: false,
      secondary: true
    }
  ]);

  readonly addressModalOpen = signal(false);
  readonly emptyPreview = signal(false);
  readonly editingAddressId = signal<number | null>(null);
  readonly pendingDelete = signal<SavedAddress | null>(null);
  readonly toast = signal<ToastState | null>(null);

  readonly addressCount = computed(() => this.addresses().length);
  readonly defaultShipping = computed(
    () => this.addresses().find((address) => address.defaultShipping) ?? null
  );
  readonly defaultBilling = computed(
    () => this.addresses().find((address) => address.defaultBilling) ?? null
  );

  readonly addressForm = this.fb.group({
    label: this.fb.control<AddressLabel>('Home', Validators.required),
    fullName: this.fb.control('', [
      Validators.required,
      Validators.maxLength(80)
    ]),
    phone: this.fb.control('', [
      Validators.required,
      Validators.pattern(/^[+()\d\s.-]{7,24}$/)
    ]),
    building: this.fb.control('', [
      Validators.required,
      Validators.maxLength(120)
    ]),
    street: this.fb.control('', [Validators.maxLength(120)]),
    city: this.fb.control('', [
      Validators.required,
      Validators.maxLength(80)
    ]),
    state: this.fb.control('', [
      Validators.required,
      Validators.maxLength(80)
    ]),
    zip: this.fb.control('', [
      Validators.required,
      Validators.pattern(/^[A-Za-z0-9 -]{3,10}$/)
    ]),
    landmark: this.fb.control('', [Validators.maxLength(120)]),
    company: this.fb.control('', [Validators.maxLength(120)]),
    instructions: this.fb.control('', [Validators.maxLength(300)]),
    defaultShipping: this.fb.control(false),
    defaultBilling: this.fb.control(false)
  });

  openAddressModal(mode: 'add' | 'edit', address?: SavedAddress): void {
    this.addressForm.reset({
      label: 'Home',
      fullName: '',
      phone: '',
      building: '',
      street: '',
      city: '',
      state: '',
      zip: '',
      landmark: '',
      company: '',
      instructions: '',
      defaultShipping: false,
      defaultBilling: false
    });

    if (mode === 'edit' && address) {
      this.editingAddressId.set(address.id);
      this.addressForm.patchValue({
        label: address.label,
        fullName: address.fullName,
        phone: address.phone,
        building: address.building,
        street: address.street,
        city: address.city,
        state: address.state,
        zip: address.zip,
        landmark: address.landmark,
        company: address.company,
        instructions: address.instructions,
        defaultShipping: address.defaultShipping,
        defaultBilling: address.defaultBilling
      });
    } else {
      this.editingAddressId.set(null);
    }

    this.addressModalOpen.set(true);
  }

  closeAddressModal(): void {
    this.addressModalOpen.set(false);
  }

  setLabelType(label: AddressLabel): void {
    this.addressForm.controls.label.setValue(label);
  }

  submitAddress(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    const value = this.addressForm.getRawValue();
    const id = this.editingAddressId();
    const address: SavedAddress = {
      id: id ?? Date.now(),
      label: value.label,
      displayName:
        value.label === 'Other'
          ? id
            ? this.addresses().find((item) => item.id === id)?.displayName ??
              'Other'
            : 'Other'
          : value.label,
      fullName: value.fullName.trim(),
      phone: value.phone.trim(),
      building: value.building.trim(),
      street: value.street.trim(),
      city: value.city.trim(),
      state: value.state.trim(),
      zip: value.zip.trim(),
      country: 'United States',
      landmark: value.landmark.trim(),
      company: value.company.trim(),
      instructions: value.instructions.trim(),
      defaultShipping: value.defaultShipping,
      defaultBilling: value.defaultBilling,
      verified: id !== null,
      secondary: value.label === 'Other'
    };

    if (id !== null) {
      this.addresses.update((items) =>
        items.map((item) => (item.id === id ? address : item))
      );
    } else {
      this.addresses.update((items) => [...items, address]);
    }

    this.applyDefaultFlags(address.id, address.defaultShipping, address.defaultBilling);
    this.addressModalOpen.set(false);
    this.showToast(
      id !== null ? 'Address Updated!' : 'Address Saved!',
      'Your address was verified with USPS and saved to your profile.',
      true
    );
  }

  setAsDefault(addressId: number, type: DefaultType): void {
    const address = this.addresses().find((item) => item.id === addressId);
    if (!address) {
      return;
    }

    const shipping = type === 'shipping';
    this.applyDefaultFlags(addressId, shipping, !shipping);
    this.showToast(
      'Default Updated',
      `"${address.displayName}" set as your primary default ${type} address.`,
      true
    );
  }

  openDeleteModal(address: SavedAddress): void {
    this.pendingDelete.set(address);
  }

  closeDeleteModal(): void {
    this.pendingDelete.set(null);
  }

  confirmDelete(): void {
    const address = this.pendingDelete();
    if (!address) {
      return;
    }

    if (address.defaultShipping || address.defaultBilling) {
      this.showToast(
        'Address Protected',
        'Set another address as default before deleting this one.',
        false
      );
      this.pendingDelete.set(null);
      return;
    }

    this.addresses.update((items) =>
      items.filter((item) => item.id !== address.id)
    );
    this.pendingDelete.set(null);
    this.showToast(
      'Address Removed',
      `The address "${address.displayName}" was deleted successfully.`,
      true
    );
  }

  toggleEmptyPreview(): void {
    this.emptyPreview.update((preview) => !preview);
  }

  openSupport(): void {
    this.showToast(
      'Support Connected',
      'Customer service desk is online 24/7.',
      true
    );
  }

  private applyDefaultFlags(
    addressId: number,
    defaultShipping: boolean,
    defaultBilling: boolean
  ): void {
    this.addresses.update((items) =>
      items.map((address) => ({
        ...address,
        defaultShipping:
          address.id === addressId
            ? defaultShipping
            : defaultShipping
              ? false
              : address.defaultShipping,
        defaultBilling:
          address.id === addressId
            ? defaultBilling
            : defaultBilling
              ? false
              : address.defaultBilling
      }))
    );
  }

  private showToast(
    title: string,
    message: string,
    success: boolean
  ): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toast.set({ title, message, success });
    this.toastTimer = setTimeout(() => this.toast.set(null), 3200);
  }
}
