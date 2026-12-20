import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { Continent } from '../../models/country.model';

@Component({
  selector: 'app-region-filter',
  standalone: false,
  templateUrl: './region-filter.html',
  styleUrl: './region-filter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'close()',
  },
})
export class RegionFilterComponent {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly regions = input<Continent[]>([]);
  readonly value = input('');
  readonly valueChange = output<string>();

  protected readonly open = signal(false);
  protected readonly selectedLabel = computed(
    () =>
      this.regions().find((region) => region.code === this.value())?.name ?? 'Filter by Continent',
  );

  toggle(): void {
    this.open.update((open) => !open);
  }

  close(): void {
    this.open.set(false);
  }

  select(code: string): void {
    this.valueChange.emit(code);
    this.close();
  }

  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}
