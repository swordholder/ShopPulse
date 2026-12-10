import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product';
import { ProductService } from '../../../core/services/product.service';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [FormsModule, ProductCardComponent],
  templateUrl: 'product-list.html'
})
export class ProductListComponent {
  cartService = inject(CartService);
  productService = inject(ProductService);

  get searchTerm(): string {
    return this.productService.searchTerm();
  }

  set searchTerm(value: string) {
    this.productService.searchTerm.set(value);
  }

  get selectedCategory(): string {
    return this.productService.selectedCategory();
  }

  set selectedCategory(value: string) {
    this.productService.selectedCategory.set(value);
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}