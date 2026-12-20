import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: false,
  template: `
    <div class="error-state" role="alert">
      <p>{{ message() }}</p>
      @if (retryable()) {
        <button type="button" class="button" (click)="retry.emit()">Try again</button>
      }
    </div>
  `,
  styles: `
    .error-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      padding: 4rem 0;
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorStateComponent {
  readonly message = input('Something went wrong.');
  readonly retryable = input(true);
  readonly retry = output<void>();
}
