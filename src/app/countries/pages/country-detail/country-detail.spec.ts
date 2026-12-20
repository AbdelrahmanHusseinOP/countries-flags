import { CountryDetail } from '../../models/country.model';
import { MAX_BORDER_COUNTRIES, toDetailView } from './country-detail';

describe('toDetailView', () => {
  const neighbours = Array.from({ length: 12 }, (_, i) => ({
    code: `C${i}`,
    name: `Country ${i}`,
  }));
  const country: CountryDetail = {
    code: 'C0',
    name: 'Country 0',
    native: 'Native',
    capital: 'Capital',
    emoji: '',
    currency: 'EUR',
    phone: '49',
    awsRegion: 'eu-central-1',
    languages: [
      { code: 'de', name: 'German' },
      { code: 'en', name: 'English' },
    ],
    continent: { code: 'EU', name: 'Europe', countries: neighbours },
  };

  it('derives the languages list and top level domain', () => {
    const view = toDetailView(country);
    expect(view.languages).toBe('German, English');
    expect(view.topLevelDomain).toBe('.c0');
  });

  it('excludes the country itself and caps border countries', () => {
    const view = toDetailView(country);
    expect(view.borders).toHaveLength(MAX_BORDER_COUNTRIES);
    expect(view.borders.some((b) => b.code === 'C0')).toBe(false);
  });
});
