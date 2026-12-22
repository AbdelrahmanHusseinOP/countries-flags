import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ErrorStateComponent } from './error-state/error-state';
import { LoaderComponent } from './loader/loader';

@NgModule({
  declarations: [LoaderComponent, ErrorStateComponent],
  imports: [CommonModule],
  exports: [CommonModule, RouterModule, ReactiveFormsModule, LoaderComponent, ErrorStateComponent],
})
export class SharedModule {}
