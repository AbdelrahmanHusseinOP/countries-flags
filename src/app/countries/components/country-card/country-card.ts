import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { CountrySummary } from '../../models/country.model';

@Component({
  selector: 'app-country-card',
  standalone: false,
  templateUrl: './country-card.html',
  styleUrl: './country-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryCardComponent {
  readonly country = input.required<CountrySummary>();
  readonly eager = input(false);
}
