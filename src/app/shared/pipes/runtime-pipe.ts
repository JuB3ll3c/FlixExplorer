import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtime',
  standalone: true
})
export class RuntimePipe implements PipeTransform {

  transform(value: number): string {
    if (!value) return '';
    const hours = Math.floor(value / 60);
    const minutes = value % 60;
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
  }

}
