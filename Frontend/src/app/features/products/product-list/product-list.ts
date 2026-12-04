import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: 'product-list.html'
})
export class ProductListComponent {
  cartService = inject(CartService);
  productService = inject(ProductService);

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}