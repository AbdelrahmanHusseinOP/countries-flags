import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: false,
  template: `
    <div class="loader" role="status">
      <span class="loader__spinner" aria-hidden="true"></span>
      <span class="loader__label">{{ label() }}</span>
    </div>
  `,
  styles: `
    .loader {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      padding: 4rem 0;
    }
    .loader__spinner {
      width: 2.5rem;
      height: 2.5rem;
      border: 3px solid var(--color-input);
      border-top-color: var(--color-text);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoaderComponent {
  readonly label = input('Loading...');
}
