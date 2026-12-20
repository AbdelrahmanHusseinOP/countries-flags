import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: false,
  template: `
    <label class="search-bar">
      <span class="visually-hidden">Search for a country</span>
      <svg class="search-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2" />
        <path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
      <input
        class="search-bar__input"
        type="search"
        placeholder="Search for a country..."
        autocomplete="off"
        [formControl]="control()"
      />
    </label>
  `,
  styleUrl: './search-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {
  readonly control = input.required<FormControl<string>>();
}
