import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'phoneCode', standalone: false })
export class PhoneCodePipe implements PipeTransform {
  transform(phone: string | null | undefined): string {
    if (!phone) {
      return 'N/A';
    }
    return phone
      .split(',')
      .map((code) => `+${code.trim()}`)
      .join(', ');
  }
}
