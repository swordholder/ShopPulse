import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: 'product-detail.html'
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cartService = inject(CartService);

  product = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.productService.products().find(product => product.id === id);
  });
}
