import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'voteAverage'
})
export class VoteAveragePipe implements PipeTransform {

  transform(value: number): string {
    if (!value) return '';
    const percent = Math.round(value * 10);
    return `${percent}%`;
  }

}
