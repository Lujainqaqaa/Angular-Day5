import { Component, OnInit } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { products } from '../products.data';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit {
  categories$!: Observable<string[]>;

  ngOnInit(): void {
    const categories = [...new Set(products.map(product => product.category))];

    this.categories$ = of(categories).pipe(delay(500));
  }
}
