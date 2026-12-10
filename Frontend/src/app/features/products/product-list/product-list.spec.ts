import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Product } from '../../../core/models/product';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { ProductListComponent } from './product-list';

describe('ProductListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListComponent],
      providers: [provideHttpClient(), provideRouter([])]
    }).compileComponents();
  });

  it('updates search and category signals through the filter form', async () => {
    const productService = TestBed.inject(ProductService);
    const product: Product = {
      id: 1,
      name: 'Gaming headphones',
      description: 'Wireless headset',
      price: 99,
      category: 'Audio',
      stockQuantity: 5,
      imageUrl: 'https://example.com/product.jpg'
    };
    productService.products.set([product]);

    const fixture = TestBed.createComponent(ProductListComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const searchInput = fixture.nativeElement.querySelector(
      'input[name="searchTerm"]'
    ) as HTMLInputElement;
    searchInput.value = 'headphones';
    searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const categorySelect = fixture.nativeElement.querySelector(
      'select[name="selectedCategory"]'
    ) as HTMLSelectElement;
    categorySelect.value = 'Audio';
    categorySelect.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();

    await fixture.whenStable();

    expect(productService.searchTerm()).toBe('headphones');
    expect(productService.selectedCategory()).toBe('Audio');
    expect(productService.filteredProducts()).toEqual([product]);
  });

  it('adds a product to the cart when its card emits addToCart', async () => {
    const productService = TestBed.inject(ProductService);
    const cartService = TestBed.inject(CartService);
    const product: Product = {
      id: 1,
      name: 'Gaming headphones',
      description: 'Wireless headset',
      price: 99,
      category: 'Audio',
      stockQuantity: 5,
      imageUrl: 'https://example.com/product.jpg'
    };
    productService.products.set([product]);

    const fixture = TestBed.createComponent(ProductListComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('app-product-card button').click();

    expect(cartService.items()).toEqual([{ product, quantity: 1 }]);
  });
});
