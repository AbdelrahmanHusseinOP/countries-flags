import { NgModule, inject } from '@angular/core';
import { RouterModule } from '@angular/router';

import { HeaderComponent } from './header/header';

@NgModule({
  declarations: [HeaderComponent],
  imports: [RouterModule],
  exports: [HeaderComponent],
})
export class CoreModule {
  constructor() {
    if (inject(CoreModule, { optional: true, skipSelf: true })) {
      throw new Error('CoreModule is already loaded. Import it in AppModule only.');
    }
  }
}
