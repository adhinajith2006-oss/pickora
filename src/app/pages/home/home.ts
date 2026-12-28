import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carousel } from '../../components/carousel/carousel';
import { ProductCard } from '../../components/product-card/product-card';
import { CatalogueState } from '../../components/catalogue-state/catalogue-state';
import { Api } from '../../services/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Carousel, ProductCard, CatalogueState],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  api = inject(Api);
  editions = [
    { title: 'Editor’s picks', ids: [15, 7, 13, 1] },
    { title: 'Campus days', ids: [1, 2, 3, 17] },
    { title: 'Studio setup', ids: [13, 9, 14, 10] },
    { title: 'After hours', ids: [8, 16, 6, 18] },
  ];
  selected = signal(this.editions[0]);

  featured = computed(() => {
    const products = this.api.products();
    const choices = this.selected()
      .ids.map((id) => products.find((item) => item.id === id))
      .filter((item) => item !== undefined);
    return choices.length === 4 ? choices : products.slice(0, 4);
  });
  constructor() {
    this.api.load();
  }
}
