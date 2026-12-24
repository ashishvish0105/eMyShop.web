import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
  signal
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';

export interface ShoppingCartItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
  sizeOptions: string[];
  selectedSize: string;
  colorOptions: string[];
  selectedColor: string;
}

@Component({
  selector: 'app-my-shoping-cart',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './my-shoping-cart.component.html',
  styleUrl: './my-shoping-cart.component.scss'
})
export class MyShopingCartComponent {
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly checkoutRequested = output<ShoppingCartItem[]>();
  readonly wishlistRequested = output<ShoppingCartItem[]>();
  readonly wishlistItemRequested = output<ShoppingCartItem>();

  get PageDetails(): {
    Title: string;
    Description: string;
    badge: string;
  } {
    return {
      Title: 'My Shopping Cart',
      Description:
        'Review your items, quantities, and delivery options before checkout.',
      badge: `${this.itemCount()} ${this.itemCount() === 1 ? 'Item' : 'Items'}`
    };
  }

  readonly items = signal<ShoppingCartItem[]>([
    {
      id: 'ems-afr-01',
      name: 'eMyshop Air Flow Runner Pro - Neon Lime',
      sku: 'EMS-AFR-01',
      price: 129,
      quantity: 1,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCopLPadCiT48DC71zAYmIb7nqrOrztLn4qZKM7T1M_XsTbM5sEtOoMkXP4rxg0jCU3hqbHwj6Bcy6P-Vaj75onJNERN-X4AXwBnPa97dqRugBhveq_xHfEP5ZuFeMURg0zC6Zs3L3ZsPVesXpr-OB0ewqcY-xO7E0uqMyQczHthNwy0UEOJ3rp_3tjqkA5WJ66tMLfmsJ4tfaLNvLw-yAedw9szgEkAMj-MmotdM',
      sizeOptions: ['10.5 US Men', '10.0 US Men', '11.0 US Men'],
      selectedSize: '10.5 US Men',
      colorOptions: ['Neon Lime', 'Electric Blue'],
      selectedColor: 'Neon Lime'
    },
    {
      id: 'ems-pth-09',
      name: 'Pro Training HyperLift - Chalk White',
      sku: 'EMS-PTH-09',
      price: 210,
      quantity: 1,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAljax4TOgU_S4QY8GrV8skVbwZSqMRhePfifcyBncLiOTP6xNP-x8jgXJdSR5UTKqO1jOSUjqienscGaJqk73nisBFEYdnzsHbia9z4eiT-AQqbjOvXDRpnVFTlUOTwNyaYAxY6j2Nq7vYAVoQnouGLAO9VzYGIFYzfhKPFNEPOxHfBiwuDMCoq6z-5yFzQUNNjw7LZUVlr1Qrg2cZcvhmXX5K-dDaODhKD7VMQh4',
      sizeOptions: ['10.0 US Men', '9.5 US Men', '10.5 US Men'],
      selectedSize: '10.0 US Men',
      colorOptions: ['Chalk White', 'Stealth Black'],
      selectedColor: 'Chalk White'
    },
    {
      id: 'ems-sck-03',
      name: 'Performance Cushioned Running Socks 3-Pack',
      sku: 'EMS-SCK-03',
      price: 24,
      quantity: 1,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8s14TBT47mEMMDTCQ_VBUk30rlRarPJnWixLcv46DI1XNjqvDzcjh2wsmT0otqx0hF7pQjjqQICSymbQH546hjdX0Y2oET7Ad-pgZqd-iC0RGqd5LJADZbTxjuLFD7v4bxijWCKb9IKFPhn5VUXkNp9NAFC11LEJVXpMHxVH5BpZEC1njnAuERm6TJJkuPX29DI_oDnPcitvPFu4RsImsTSGtczCNLhHTSxQ8aUA',
      sizeOptions: ['L', 'M', 'XL'],
      selectedSize: 'L',
      colorOptions: ['White / Gray / Navy', 'All Black'],
      selectedColor: 'White / Gray / Navy'
    },
    {
      id: 'ems-wuc-08',
      name: 'Women\'s Ultra Cushioned - Obsidian Navy',
      sku: 'EMS-WUC-08',
      price: 89,
      quantity: 1,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBduqGQi0515i6islF3GKskj3JeBa9Xcxd718J9NhK55aNMv17Fh8REFd2mvc8MISDB_iJTgsnqEDxDIlDSyIzZQYfn3acD6KxT9Fgu0X-FJh5YEwAgpLqTKRL2CsfJGjniKKFLBSt8fXIXyjG5gWKVM6i-BQNs2jtAG-BIEJyydX8fWGtuzu5MWPMGiawzyUL4UTLJxAg9oaIxxWKbFW7J4HsjermaDgydpzSxG7Y',
      sizeOptions: ['8.0 US Women', '7.5 US Women', '8.5 US Women'],
      selectedSize: '8.0 US Women',
      colorOptions: ['Obsidian Navy', 'Rose Quartz'],
      selectedColor: 'Obsidian Navy'
    }
  ]);

  readonly promoForm = this.fb.group({
    code: ['', Validators.required]
  });

  readonly discountRate = signal(0);
  readonly promoFeedback = signal('');
  readonly promoStatus = signal<'success' | 'error' | ''>('');
  readonly cartStatus = signal('');

  readonly itemCount = computed(() =>
    this.items().reduce((count, item) => count + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  readonly discountAmount = computed(() =>
    this.subtotal() * this.discountRate()
  );

  readonly discountedSubtotal = computed(() =>
    this.subtotal() - this.discountAmount()
  );

  readonly tax = computed(() => this.discountedSubtotal() * 0.08);
  readonly total = computed(() => this.discountedSubtotal() + this.tax());

  increaseQuantity(id: string): void {
    this.updateItem(id, item => ({
      ...item,
      quantity: Math.min(99, item.quantity + 1)
    }));
  }

  decreaseQuantity(id: string): void {
    this.updateItem(id, item => ({
      ...item,
      quantity: Math.max(1, item.quantity - 1)
    }));
  }

  updateSize(id: string, selectedSize: string): void {
    this.updateItem(id, item => ({ ...item, selectedSize }));
  }

  updateColor(id: string, selectedColor: string): void {
    this.updateItem(id, item => ({ ...item, selectedColor }));
  }

  removeItem(id: string): void {
    const item = this.items().find(cartItem => cartItem.id === id);
    this.items.update(items => items.filter(cartItem => cartItem.id !== id));
    this.cartStatus.set(item ? `${item.name} was removed from your cart.` : 'Item removed.');
  }

  clearCart(): void {
    this.items.set([]);
    this.cartStatus.set('Your shopping cart is now empty.');
  }

  moveToWishlist(id: string): void {
    const item = this.items().find(cartItem => cartItem.id === id);
    if (!item) return;

    this.wishlistItemRequested.emit(item);
    this.items.update(items => items.filter(cartItem => cartItem.id !== id));
    this.cartStatus.set(`${item.name} was moved to your wishlist.`);
  }

  saveAllToWishlist(): void {
    const items = this.items();
    if (!items.length) {
      this.cartStatus.set('Your cart is empty.');
      return;
    }

    this.wishlistRequested.emit(items);
    this.cartStatus.set(`${items.length} item(s) saved to your wishlist.`);
  }

  applySuggestedCoupon(): void {
    this.promoForm.controls.code.setValue('VIPGOLD15');
    this.applyPromo();
  }

  applyPromo(): void {
    const code = this.promoForm.controls.code.value.trim().toUpperCase();

    if (!code) {
      this.promoForm.controls.code.markAsTouched();
      this.promoStatus.set('error');
      this.promoFeedback.set('Enter a promo code.');
      return;
    }

    if (code === 'VIPGOLD15') {
      this.discountRate.set(0.15);
      this.promoStatus.set('success');
      this.promoFeedback.set('15% Gold VIP discount applied.');
      return;
    }

    this.discountRate.set(0);
    this.promoStatus.set('error');
    this.promoFeedback.set('That promo code is not valid.');
  }

  proceedToCheckout(): void {
    const items = this.items();
    if (!items.length) return;

    this.checkoutRequested.emit(items);
    this.cartStatus.set('Checkout request created.');
  }

  private updateItem(
    id: string,
    update: (item: ShoppingCartItem) => ShoppingCartItem
  ): void {
    this.items.update(items =>
      items.map(item => item.id === id ? update(item) : item)
    );
  }
}
