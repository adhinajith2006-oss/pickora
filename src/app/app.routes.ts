import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { SinglePage } from './pages/single-page/single-page';
import { AboutUs } from './pages/about-us/about-us';
import { ContactUs } from './pages/contact-us/contact-us';
import { Saved } from './pages/saved/saved';

export const routes: Routes = [
  { path: '', component: Home, title: 'Pickora | Style, tech and culture' },
  { path: 'products', component: Products, title: 'Products | Pickora' },
  { path: 'products/:id', component: SinglePage, title: 'Product details | Pickora' },
  { path: 'saved', component: Saved, title: 'Saved products | Pickora' },
  { path: 'about_us', component: AboutUs, title: 'About us | Pickora' },
  { path: 'contact_us', component: ContactUs, title: 'Contact us | Pickora' },
  { path: 'single-page/:id', redirectTo: 'products/:id' },
  { path: '**', redirectTo: '' },
];
