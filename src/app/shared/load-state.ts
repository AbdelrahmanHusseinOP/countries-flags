import { OperatorFunction, catchError, map, of, startWith } from 'rxjs';

export type LoadState<T> =
  { status: 'loading' } | { status: 'error'; message: string } | { status: 'loaded'; data: T };

export function withLoadState<T>(errorMessage: string): OperatorFunction<T, LoadState<T>> {
  return (source) =>
    source.pipe(
      map((data): LoadState<T> => ({ status: 'loaded', data })),
      startWith<LoadState<T>>({ status: 'loading' }),
      catchError(() => of<LoadState<T>>({ status: 'error', message: errorMessage })),
    );
}
