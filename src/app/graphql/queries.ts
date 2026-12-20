import { gql } from 'apollo-angular';

import {
  ContinentsQueryResult,
  CountriesQueryResult,
  CountryQueryResult,
  CountryQueryVariables,
} from '../countries/models/country.model';

export const GET_COUNTRIES = gql<CountriesQueryResult, Record<string, never>>`
  query GetCountries {
    countries {
      code
      name
      capital
      emoji
      currency
      phone
      continent {
        code
        name
      }
    }
  }
`;

export const GET_COUNTRY = gql<CountryQueryResult, CountryQueryVariables>`
  query GetCountry($code: ID!) {
    country(code: $code) {
      code
      name
      native
      capital
      emoji
      currency
      phone
      awsRegion
      languages {
        code
        name
      }
      continent {
        code
        name
        countries {
          code
          name
        }
      }
    }
  }
`;

export const GET_CONTINENTS = gql<ContinentsQueryResult, Record<string, never>>`
  query GetContinents {
    continents {
      code
      name
    }
  }
`;
