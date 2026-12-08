import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product';
import { CartComponent } from './cart';

describe('CartComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartComponent],
      providers: [provideHttpClient(), provideRouter([])]
    }).compileComponents();
  });

  it('updates quantity and removes a cart item', () => {
    const cartService = TestBed.inject(CartService);
    const product: Product = {
      id: 1,
      name: 'Test product',
      description: 'A test product',
      price: 12.5,
      category: 'Test',
      stockQuantity: 3,
      imageUrl: 'https://example.com/product.jpg'
    };
    cartService.addToCart(product);

    const fixture = TestBed.createComponent(CartComponent);
    fixture.detectChanges();

    const increaseButton = fixture.nativeElement.querySelector(
      'button[aria-label="Increase quantity of Test product"]'
    ) as HTMLButtonElement;
    increaseButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Subtotal: $25.00');
    expect(fixture.nativeElement.textContent).toContain('2');

    const removeButton = fixture.nativeElement.querySelector(
      'button[aria-label="Remove Test product from cart"]'
    ) as HTMLButtonElement;
    removeButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Your cart is empty.');
  });
});
