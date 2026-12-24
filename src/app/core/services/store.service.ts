import { Injectable, signal, inject } from '@angular/core';
import { LocalStarageService } from '../Comman/local-starage.service';

/**
 * Service to manage store ID and store data for the seller dashboard.
 * This service stores the store ID after registration and makes it available
 * for the Shop Configuration page to load and update store data.
 */
@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private localStorageService = inject(LocalStarageService);
  private storeIdSignal = signal<string | null>(null);
  private storeDataSignal = signal<any>(null);
  private readonly STORE_ID_KEY = 'emyshop.storeId';

  /**
   * Save the store ID after successful registration
   * @param storeId - The ID of the registered store
   */
  setStoreId(storeId: string): void {
    this.storeIdSignal.set(storeId);
    this.localStorageService.setLocalStorage(this.STORE_ID_KEY, storeId);
  }

  /**
   * Retrieve the current store ID
   * @returns The store ID or null if not set
   */
  getStoreId(): string | null {
    // First check signal
    const signalValue = this.storeIdSignal();
    if (signalValue) return signalValue;

    // Fall back to localStorage
    const localStorageValue = this.localStorageService.getLocalStorage(this.STORE_ID_KEY);
    if (localStorageValue) {
      this.storeIdSignal.set(localStorageValue);
      return localStorageValue;
    }
    return null;
  }

  /**
   * Clear the store ID (typically on logout)
   */
  clearStoreId(): void {
    this.storeIdSignal.set(null);
    this.localStorageService.removeItemLocalStorage(this.STORE_ID_KEY);
  }

  /**
   * Cache store data for the current session
   * @param data - The store data object
   */
  setStoreData(data: any): void {
    this.storeDataSignal.set(data);
  }

  /**
   * Retrieve cached store data
   * @returns The cached store data or null
   */
  getStoreData(): any {
    return this.storeDataSignal();
  }

  /**
   * Clear cached store data
   */
  clearStoreData(): void {
    this.storeDataSignal.set(null);
  }

  /**
   * Check if a store ID is currently set
   * @returns true if store ID exists, false otherwise
   */
  hasStoreId(): boolean {
    return this.getStoreId() !== null;
  }
}
