import { Component, inject, signal, computed } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { CatalogueState } from '../../components/catalogue-state/catalogue-state';
import { Api } from '../../services/api';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { categoryLabel } from '../../product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductCard, CatalogueState],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  api = inject(Api);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  categoryLabel = categoryLabel;
  category = signal('');
  search = signal('');
  sort = signal('');
  categories = computed(() => [...new Set(this.api.products().map((item) => item.category))]);
  filters = computed(() => ({
    q: this.search() || null,
    category: this.category() || null,
    sort: this.sort() || null,
  }));

  results = computed(() => {
    const term = this.search().trim().toLowerCase();
    const list = this.api.products().filter((item) => {
      const text = [item.title, item.description, categoryLabel(item.category)].join(' ').toLowerCase();
      return (!this.category() || item.category === this.category()) && text.includes(term);
    });
    switch (this.sort()) {
      case 'low':
        return list.sort((a, b) => a.price - b.price);
      case 'high':
        return list.sort((a, b) => b.price - a.price);
      case 'rating':
        return list.sort((a, b) => b.rating.rate - a.rating.rate);
      default:
        return list;
    }
  });

  constructor() {
    this.api.load();
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.search.set(params.get('q') || '');
      this.category.set(params.get('category') || '');
      this.sort.set(params.get('sort') || '');
    });
  }

  // Keep the current selection in the address so refresh and Back restore it.
  update(q: string, category: string, sort: string) {
    this.router.navigate(['/products'], {
      queryParams: { q: q || null, category: category || null, sort: sort || null },
      replaceUrl: true,
    });
  }
}
