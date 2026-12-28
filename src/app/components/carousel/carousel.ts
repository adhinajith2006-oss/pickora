import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class Carousel {
  slides = [
    {
      file: 'collection',
      alt: 'A model in a cobalt jacket with headphones and dark glasses',
      label: 'The Pickora edit',
      title: 'Your style,',
      end: 'your picks',
      text: 'Discover fashion, jewellery and tech picked by our editors. Save the finds you love.',
      button: 'Explore products',
      category: null,
    },
    {
      file: 'gold',
      alt: 'Gold hoops and fine chains on limestone blocks',
      label: 'Jewellery',
      title: 'A little shine,',
      end: 'after hours',
      text: 'Find a ring, bracelet or pair of earrings to make a familiar outfit feel new.',
      button: 'Explore jewellery',
      category: 'jewelery',
    },
    {
      file: 'layers',
      alt: 'A navy cap resting on a stack of folded shirts',
      label: 'Men’s clothing',
      title: 'Off duty,',
      end: 'on campus',
      text: 'Browse relaxed tees and versatile jackets for workdays and weekends.',
      button: 'Explore menswear',
      category: "men's clothing",
    },
  ];
  index = 0;
  move(step: number) {
    this.index = (this.index + step + this.slides.length) % this.slides.length;
  }
}
