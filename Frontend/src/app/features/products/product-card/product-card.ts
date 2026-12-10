import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: 'product-card.html'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  private productService = inject(ProductService);

  get imageUrl(): string {
    return this.productService.getImageUrl(this.product);
  }

  onAddToCart(): void {
    this.addToCart.emit(this.product);
  }
}
