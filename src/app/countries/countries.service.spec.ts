import { filterCountries } from './countries.service';
import { CountrySummary } from './models/country.model';

const country = (code: string, name: string, continent: string): CountrySummary => ({
  code,
  name,
  capital: null,
  emoji: '',
  currency: null,
  phone: '1',
  continent: { code: continent, name: continent },
});

describe('filterCountries', () => {
  const countries = [
    country('DE', 'Germany', 'EU'),
    country('EG', 'Egypt', 'AF'),
    country('FR', 'France', 'EU'),
  ];

  it('returns every country when the filter is empty', () => {
    expect(filterCountries(countries, { search: '', region: '' })).toEqual(countries);
  });

  it('matches names case-insensitively and ignores surrounding whitespace', () => {
    const result = filterCountries(countries, { search: '  GER ', region: '' });
    expect(result.map((c) => c.code)).toEqual(['DE']);
  });

  it('filters by region', () => {
    const result = filterCountries(countries, { search: '', region: 'EU' });
    expect(result.map((c) => c.code)).toEqual(['DE', 'FR']);
  });

  it('combines search and region', () => {
    expect(filterCountries(countries, { search: 'eg', region: 'EU' })).toEqual([]);
  });
});
