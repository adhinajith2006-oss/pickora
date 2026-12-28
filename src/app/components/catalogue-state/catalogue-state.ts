import { Component, inject } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-catalogue-state',
  standalone: true,
  imports: [],
  templateUrl: './catalogue-state.html',
  styleUrl: './catalogue-state.css',
})
export class CatalogueState {
  api = inject(Api);
}
