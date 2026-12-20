import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ErrorStateComponent } from './error-state/error-state';
import { FlagUrlPipe } from './flag-url.pipe';
import { LoaderComponent } from './loader/loader';
import { PhoneCodePipe } from './phone-code.pipe';

@NgModule({
  declarations: [LoaderComponent, ErrorStateComponent, FlagUrlPipe, PhoneCodePipe],
  imports: [CommonModule],
  exports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    LoaderComponent,
    ErrorStateComponent,
    FlagUrlPipe,
    PhoneCodePipe,
  ],
})
export class SharedModule {}
