import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  values = [
    {
      name: 'Start with a theme',
      text: 'Choose Campus days, Studio setup or After hours on our homepage to see four picks for each occasion.',
    },
    {
      name: 'Check the details',
      text: 'See the full description, price in US dollars and number of ratings before adding a piece to your shortlist.',
    },
    {
      name: 'Keep your favourites',
      text: 'Tap the heart and come back later. Your list stays in this browser, without an account.',
    },
  ];
}
