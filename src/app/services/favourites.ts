import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Favourites {
  private key = 'pickora-saved-ids';
  ids = signal<number[]>(this.read());

  private read(): number[] {
    try {
      const data = JSON.parse(localStorage.getItem(this.key) || '[]');
      return Array.isArray(data) ? data.filter(Number.isInteger) : [];
    } catch {
      return [];
    }
  }

  has(id: number) {
    return this.ids().includes(id);
  }

  toggle(id: number) {
    const current = this.ids();
    const updated = this.has(id) ? current.filter((value) => value !== id) : [...current, id];
    this.ids.set(updated);
    // Private browsers may disable storage. The list still works in this tab.
    try {
      localStorage.setItem(this.key, JSON.stringify(updated));
    } catch {}
  }
}
