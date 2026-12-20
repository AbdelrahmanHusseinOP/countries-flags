import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, Observable, combineLatest, map, switchMap, throwError } from 'rxjs';

import { CountriesService, withLoadState } from '../../countries.service';
import { CountryDetail, CountryReference, LoadState } from '../../models/country.model';

export const MAX_BORDER_COUNTRIES = 8;

export interface CountryDetailView {
  country: CountryDetail;
  languages: string;
  topLevelDomain: string;
  borders: CountryReference[];
}

export function toDetailView(country: CountryDetail): CountryDetailView {
  return {
    country,
    languages: country.languages.map((language) => language.name).join(', ') || 'N/A',
    topLevelDomain: `.${country.code.toLowerCase()}`,
    borders: country.continent.countries
      .filter((neighbour) => neighbour.code !== country.code)
      .slice(0, MAX_BORDER_COUNTRIES),
  };
}

@Component({
  selector: 'app-country-detail',
  standalone: false,
  templateUrl: './country-detail.html',
  styleUrl: './country-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryDetailComponent {
  private readonly countriesService = inject(CountriesService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly reload$ = new BehaviorSubject<void>(undefined);

  readonly state$: Observable<LoadState<CountryDetailView>> = combineLatest([
    this.route.paramMap.pipe(map((params) => params.get('code') ?? '')),
    this.reload$,
  ]).pipe(
    switchMap(([code]) =>
      this.countriesService.getCountry(code).pipe(
        switchMap((country) =>
          country ? [toDetailView(country)] : throwError(() => new Error('Not found')),
        ),
        withLoadState<CountryDetailView>(`We couldn't load the country "${code}".`),
      ),
    ),
  );

  goBack(): void {
    if (this.router.lastSuccessfulNavigation()?.previousNavigation) {
      this.location.back();
    } else {
      void this.router.navigate(['/']);
    }
  }

  reload(): void {
    this.reload$.next();
  }
}
