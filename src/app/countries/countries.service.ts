import { Injectable, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { Observable, OperatorFunction, catchError, map, of, startWith } from 'rxjs';

import { GET_CONTINENTS, GET_COUNTRIES, GET_COUNTRY } from '../graphql/queries';
import {
  Continent,
  CountryDetail,
  CountryFilter,
  CountrySummary,
  LoadState,
} from './models/country.model';

export function withLoadState<T>(errorMessage: string): OperatorFunction<T, LoadState<T>> {
  return (source) =>
    source.pipe(
      map((data): LoadState<T> => ({ status: 'loaded', data })),
      startWith<LoadState<T>>({ status: 'loading' }),
      catchError(() => of<LoadState<T>>({ status: 'error', message: errorMessage })),
    );
}

export function filterCountries(
  countries: CountrySummary[],
  filter: CountryFilter,
): CountrySummary[] {
  const term = filter.search.trim().toLowerCase();
  return countries.filter(
    (country) =>
      (!filter.region || country.continent.code === filter.region) &&
      (!term || country.name.toLowerCase().includes(term)),
  );
}

@Injectable({ providedIn: 'root' })
export class CountriesService {
  private readonly apollo = inject(Apollo);

  getCountries(): Observable<CountrySummary[]> {
    return this.apollo
      .query({ query: GET_COUNTRIES })
      .pipe(
        map(({ data }) =>
          [...(data?.countries ?? [])].sort((a, b) => a.name.localeCompare(b.name)),
        ),
      );
  }

  getCountry(code: string): Observable<CountryDetail | null> {
    return this.apollo
      .query({ query: GET_COUNTRY, variables: { code: code.toUpperCase() } })
      .pipe(map(({ data }) => data?.country ?? null));
  }

  getContinents(): Observable<Continent[]> {
    return this.apollo
      .query({ query: GET_CONTINENTS })
      .pipe(map(({ data }) => data?.continents ?? []));
  }
}
