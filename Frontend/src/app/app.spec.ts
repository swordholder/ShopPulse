import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { Product } from './core/models/product';
import { CartService } from './core/services/cart.service';
import { ProductListComponent } from './features/products/product-list/product-list';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, ProductListComponent],
      providers: [provideRouter([]), provideHttpClient()]
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the catalog title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('ShopPulse Catalog');
  });

  it('should add a product to the cart', () => {
    const fixture = TestBed.createComponent(ProductListComponent);
    const product: Product = {
      id: 1,
      name: 'Test product',
      description: 'A test product',
      price: 12.5,
      category: 'Test',
      stockQuantity: 3,
      imageUrl: '/api/products/1/image'
    };

    fixture.componentInstance.onAddToCart(product);

    expect(TestBed.inject(CartService).items()).toEqual([{ product, quantity: 1 }]);
  });
});
