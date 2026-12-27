import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BehaviorSubject,
  Observable,
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  shareReplay,
  skip,
  startWith,
  switchMap,
} from 'rxjs';

import { LoadState, withLoadState } from '../../../shared/load-state';
import { CountriesService, filterCountries } from '../../countries.service';
import { Continent, CountryFilter, CountrySummary } from '../../models/country.model';

export const SEARCH_DEBOUNCE_MS = 300;

@Component({
  selector: 'app-country-list',
  standalone: false,
  templateUrl: './country-list.html',
  styleUrl: './country-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryListComponent {
  private readonly countriesService = inject(CountriesService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly initialParams = this.route.snapshot.queryParamMap;
  private readonly reload$ = new BehaviorSubject<void>(undefined);

  readonly searchControl = new FormControl(this.initialParams.get('search') ?? '', {
    nonNullable: true,
  });
  readonly region$ = new BehaviorSubject<string>(this.initialParams.get('region') ?? '');

  readonly continents$: Observable<Continent[]> = this.countriesService
    .getContinents()
    .pipe(catchError(() => of([])));

  private readonly filter$: Observable<CountryFilter> = combineLatest([
    this.searchControl.valueChanges.pipe(
      debounceTime(SEARCH_DEBOUNCE_MS),
      startWith(this.searchControl.value),
      distinctUntilChanged(),
    ),
    this.region$.pipe(distinctUntilChanged()),
  ]).pipe(
    map(([search, region]) => ({ search, region })),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  readonly state$: Observable<LoadState<CountrySummary[]>> = combineLatest([
    this.reload$.pipe(
      switchMap(() =>
        this.countriesService
          .getCountries()
          .pipe(withLoadState<CountrySummary[]>('Could not load countries. Please try again.')),
      ),
    ),
    this.filter$,
  ]).pipe(
    map(([state, filter]) =>
      state.status === 'loaded' ? { ...state, data: filterCountries(state.data, filter) } : state,
    ),
  );

  constructor() {
    this.filter$.pipe(skip(1), takeUntilDestroyed()).subscribe(({ search, region }) => {
      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { search: search.trim() || null, region: region || null },
        replaceUrl: true,
      });
    });
  }

  onRegionChange(region: string): void {
    this.region$.next(region);
  }

  reload(): void {
    this.reload$.next();
  }
}
