import { PhoneCodePipe } from './phone-code.pipe';

describe('PhoneCodePipe', () => {
  const pipe = new PhoneCodePipe();

  it('prefixes each dialling code with a plus sign', () => {
    expect(pipe.transform('1809,1829')).toBe('+1809, +1829');
  });

  it('falls back to N/A when empty', () => {
    expect(pipe.transform('')).toBe('N/A');
  });
});
