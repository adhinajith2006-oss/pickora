import { map } from 'rxjs';
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../product';

@Injectable({ providedIn: 'root' })
export class Api {
  private http = inject(HttpClient);
  private url = 'https://fakestoreapi.com/products';
  products = signal<Product[]>([]);
  loading = signal(false);
  offline = signal(false);
  failed = signal(false);

  getProducts() {
    return this.http.get<Product[]>(this.url, { timeout: 10000 });
  }

  getBackupById(id: number) {
    return this.http
      .get<Product[]>('products.json')
      .pipe(map((items) => items.find((item) => item.id === id)));
  }

  getProductById(id: number) {
    return this.http.get<Product | null>(this.url + '/' + id, { timeout: 9000 });
  }

  // Share one catalogue between Home, Products and Saved.
  load(retry = false) {
    if (this.loading() || (!retry && this.products().length)) return;
    this.loading.set(true);
    this.failed.set(false);
    this.getProducts().subscribe({
      next: (items) => this.show(items, false),
      error: () => this.loadBackup(),
    });
  }

  private loadBackup() {
    this.http.get<Product[]>('products.json').subscribe({
      next: (items) => this.show(items, true),
      error: () => {
        this.loading.set(false);
        this.failed.set(true);
      },
    });
  }
  private show(items: Product[], offline: boolean) {
    this.products.set(items);
    this.offline.set(offline);
    this.loading.set(false);
  }
}
