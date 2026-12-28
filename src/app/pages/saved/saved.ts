import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { CatalogueState } from '../../components/catalogue-state/catalogue-state';
import { Api } from '../../services/api';
import { Favourites } from '../../services/favourites';

@Component({
  selector: 'app-saved',
  standalone: true,
  imports: [RouterLink, ProductCard, CatalogueState],
  templateUrl: './saved.html',
  styleUrl: './saved.css',
})
export class Saved {
  api = inject(Api);
  saved = inject(Favourites);
  items = computed(() => this.api.products().filter((item) => this.saved.has(item.id)));
  constructor() {
    if (this.saved.ids().length) this.api.load();
  }
  clear() {
    for (const id of this.saved.ids()) this.saved.toggle(id);
  }
}
