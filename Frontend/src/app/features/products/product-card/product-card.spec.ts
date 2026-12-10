import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Product } from '../../../core/models/product';
import { ProductCardComponent } from './product-card';

describe('ProductCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
      providers: [provideHttpClient(), provideRouter([])]
    }).compileComponents();
  });

  it('emits the product when Add to Cart is clicked', () => {
    const product: Product = {
      id: 1,
      name: 'Gaming headphones',
      description: 'Wireless headset',
      price: 99,
      category: 'Audio',
      stockQuantity: 5,
      imageUrl: 'https://example.com/product.jpg'
    };
    const fixture = TestBed.createComponent(ProductCardComponent);
    const emittedProducts: Product[] = [];
    fixture.componentRef.setInput('product', product);
    fixture.componentInstance.addToCart.subscribe((emittedProduct) =>
      emittedProducts.push(emittedProduct)
    );
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();

    expect(emittedProducts).toEqual([product]);
  });
});
