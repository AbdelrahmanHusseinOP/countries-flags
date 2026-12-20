import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CountryDetailComponent } from './pages/country-detail/country-detail';
import { CountryListComponent } from './pages/country-list/country-list';

const routes: Routes = [
  { path: '', component: CountryListComponent, title: 'Where in the world?' },
  { path: ':code', component: CountryDetailComponent, title: 'Country details' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CountriesRoutingModule {}
