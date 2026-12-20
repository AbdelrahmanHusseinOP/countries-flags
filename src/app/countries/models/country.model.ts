export interface Continent {
  code: string;
  name: string;
}

export interface Language {
  code: string;
  name: string;
}

export interface CountrySummary {
  code: string;
  name: string;
  capital: string | null;
  emoji: string;
  currency: string | null;
  phone: string;
  continent: Continent;
}

export interface CountryReference {
  code: string;
  name: string;
}

export interface CountryDetail extends Omit<CountrySummary, 'continent'> {
  native: string;
  awsRegion: string;
  languages: Language[];
  continent: Continent & { countries: CountryReference[] };
}

export interface CountriesQueryResult {
  countries: CountrySummary[];
}

export interface CountryQueryResult {
  country: CountryDetail | null;
}

export interface CountryQueryVariables {
  code: string;
}

export interface ContinentsQueryResult {
  continents: Continent[];
}

export interface CountryFilter {
  search: string;
  region: string;
}

export type LoadState<T> =
  { status: 'loading' } | { status: 'error'; message: string } | { status: 'loaded'; data: T };
