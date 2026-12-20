import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared-module';
import { CountryCardComponent } from './components/country-card/country-card';
import { RegionFilterComponent } from './components/region-filter/region-filter';
import { SearchBarComponent } from './components/search-bar/search-bar';
import { CountriesRoutingModule } from './countries-routing-module';
import { CountryDetailComponent } from './pages/country-detail/country-detail';
import { CountryListComponent } from './pages/country-list/country-list';

@NgModule({
  declarations: [
    CountryListComponent,
    CountryDetailComponent,
    CountryCardComponent,
    SearchBarComponent,
    RegionFilterComponent,
  ],
  imports: [SharedModule, CountriesRoutingModule],
})
export class CountriesModule {}
