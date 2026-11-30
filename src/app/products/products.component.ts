import { Component } from '@angular/core';
import { products } from '../products.data';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.component.css',
  templateUrl: './products.component.html',
})
export class ProductsComponent {readonly products = products;}
