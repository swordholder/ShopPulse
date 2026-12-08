import { Routes } from '@angular/router';
import { ProductListComponent } from './features/products/product-list/product-list';
import { ProductDetailComponent } from './features/products/product-detail/product-detail';
import { CartComponent } from './features/cart/cart';

export const routes: Routes = [
  { path: '', component: ProductListComponent }, // Loads ProductListComponent at http://localhost:4200/
  { path: 'products/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' }
];
