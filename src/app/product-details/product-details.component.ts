import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { products } from '../products.data';


@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.component.css',
  templateUrl: './product-details.component.html',
})

export class ProductDetailsComponent {
  readonly product$;

  constructor(route: ActivatedRoute) {
    this.product$ = route.paramMap.pipe(
      map(params => {
        const id = params.get('id');
        return products.find(product => String(product.id) === id);
      })
    );
  }
}