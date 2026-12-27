import { graphql } from './generated';

export const GET_COUNTRIES = graphql(`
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
`);

export const GET_COUNTRY = graphql(`
  query GetCountry($code: ID!) {
    country(code: $code) {
      code
      name
      native
      capital
      emoji
      currency
      phone
      languages {
        code
        name
      }
      continent {
        code
        name
      }
    }
  }
`);

export const GET_CONTINENTS = graphql(`
  query GetContinents {
    continents {
      code
      name
    }
  }
`);
