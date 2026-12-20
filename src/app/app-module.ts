import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { CoreModule } from './core/core-module';
import { GraphQLModule } from './graphql/graphql-module';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, AppRoutingModule, CoreModule, GraphQLModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
