import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Favourites } from '../../services/favourites';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  saved = inject(Favourites);
  router = inject(Router);
  menu = false;
  search = false;

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationEnd) this.close();
    });
  }
  toggleSearch(input: HTMLInputElement) {
    this.menu = false;
    this.search = !this.search;
    if (this.search) requestAnimationFrame(() => input.focus());
  }

  close() {
    this.menu = false;
    this.search = false;
  }
  find(term: string) {
    this.router.navigate(['/products'], { queryParams: { q: term.trim() || null } });
    this.close();
  }
}
