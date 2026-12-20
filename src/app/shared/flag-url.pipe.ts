import { Pipe, PipeTransform } from '@angular/core';

export type FlagWidth = 80 | 160 | 320 | 640;

@Pipe({ name: 'flagUrl', standalone: false })
export class FlagUrlPipe implements PipeTransform {
  transform(code: string | null | undefined, width: FlagWidth = 320): string {
    return code ? `https://flagcdn.com/w${width}/${code.toLowerCase()}.png` : '';
  }
}
