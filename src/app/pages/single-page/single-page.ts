import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, of, catchError, Subject } from 'rxjs';
import { Product, categoryLabel, imageFallback } from '../../product';
import { Api } from '../../services/api';
import { Favourites } from '../../services/favourites';

@Component({
  selector: 'app-single-page',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './single-page.html',
  styleUrl: './single-page.css',
})
export class SinglePage {
  private api = inject(Api);
  private route = inject(ActivatedRoute);
  private requests = new Subject<number>();
  saved = inject(Favourites);
  item = signal<Product | null>(null);
  state = signal<'loading' | 'ready' | 'missing' | 'error'>('loading');
  backup = signal(false);
  categoryLabel = categoryLabel;
  imageFallback = imageFallback;
  filters = this.route.snapshot.queryParams;
  id = 0;

  constructor() {
    // switchMap stops an earlier request when a different product is selected.
    this.requests
      .pipe(
        switchMap((id) => {
          if (!Number.isSafeInteger(id) || id < 1) return of(null);
          return this.api.getProductById(id).pipe(
            catchError((error) => {
              if (error.status === 404) return of(null);
              const cached = this.api.products().find((product) => product.id === id);
              if (cached) {
                this.backup.set(true);
                return of(cached);
              }
              return this.api.getBackupById(id).pipe(catchError(() => of(undefined)));
            })
          );
        }),
        takeUntilDestroyed()
      )
      .subscribe((product) => {
        this.item.set(product ?? null);
        if (product === undefined) this.state.set('error');
        else if (!product || product.id !== this.id) this.state.set('missing');
        else {
          if (product.image.startsWith('images/')) this.backup.set(true);
          this.state.set('ready');
        }
      });
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.id = Number(params.get('id'));
      this.load();
    });
  }

  load() {
    this.state.set('loading');
    this.backup.set(false);
    this.requests.next(this.id);
  }
}
