import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product, categoryLabel, imageFallback } from '../../product';
import { Favourites } from '../../services/favourites';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product = input.required<Product>();
  filters = input<Record<string, string | null>>({});
  saved = inject(Favourites);
  categoryLabel = categoryLabel;
  imageFallback = imageFallback;
}
