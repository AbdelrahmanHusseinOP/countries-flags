import { firstValueFrom, of, throwError, toArray } from 'rxjs';

import { withLoadState } from './load-state';

describe('withLoadState', () => {
  it('emits loading, then the loaded data', async () => {
    const states = await firstValueFrom(of([1, 2]).pipe(withLoadState('failed'), toArray()));
    expect(states).toEqual([{ status: 'loading' }, { status: 'loaded', data: [1, 2] }]);
  });

  it('turns an error into an error state with the given message', async () => {
    const states = await firstValueFrom(
      throwError(() => new Error('boom')).pipe(withLoadState('Could not load.'), toArray()),
    );
    expect(states).toEqual([
      { status: 'loading' },
      { status: 'error', message: 'Could not load.' },
    ]);
  });
});
