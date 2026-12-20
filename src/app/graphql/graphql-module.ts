import { NgModule, inject } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { InMemoryCache } from '@apollo/client';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';

export const COUNTRIES_API_URL = 'https://countries.trevorblades.com/graphql';

@NgModule({
  providers: [
    provideHttpClient(withFetch()),
    provideApollo(() => {
      const httpLink = inject(HttpLink);
      return {
        link: httpLink.create({ uri: COUNTRIES_API_URL }),
        cache: new InMemoryCache(),
      };
    }),
  ],
})
export class GraphQLModule {}
