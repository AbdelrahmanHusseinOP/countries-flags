import type {
  GetContinentsQuery,
  GetCountriesQuery,
  GetCountryQuery,
} from '../../graphql/generated/graphql';

export type CountrySummary = GetCountriesQuery['countries'][number];
export type CountryDetail = NonNullable<GetCountryQuery['country']>;
export type Continent = GetContinentsQuery['continents'][number];

export interface CountryFilter {
  search: string;
  region: string;
}
