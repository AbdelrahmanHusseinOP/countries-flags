import { CountryDetail } from '../../models/country.model';
import { toDetailView } from './country-detail';

describe('toDetailView', () => {
  const country: CountryDetail = {
    code: 'DE',
    name: 'Germany',
    native: 'Deutschland',
    capital: 'Berlin',
    emoji: '🇩🇪',
    currency: 'EUR',
    phone: '49',
    languages: [
      { code: 'de', name: 'German' },
      { code: 'en', name: 'English' },
    ],
    continent: { code: 'EU', name: 'Europe' },
  };

  it('joins the language names returned by the API', () => {
    expect(toDetailView(country).languages).toBe('German, English');
  });

  it('falls back to N/A when the API returns no languages', () => {
    expect(toDetailView({ ...country, languages: [] }).languages).toBe('N/A');
  });
});
