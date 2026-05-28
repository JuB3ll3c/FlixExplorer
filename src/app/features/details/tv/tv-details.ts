import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MediaDetails } from "../../../shared/components/media-details/media-details";
import { TVShowDetail } from '../../../core/models/tmdb.types';
import { DatePipe } from '@angular/common';
import { VoteAveragePipe } from '../../../shared/pipes/vote-average-pipe';

@Component({
  selector: 'app-tv-details',
  imports: [MediaDetails, DatePipe, VoteAveragePipe],
  templateUrl: './tv-details.html',
  styleUrl: './tv-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TvDetails { 
  tv = input.required<TVShowDetail>();
  posterUrl = computed(() => 'https://media.themoviedb.org/t/p/w300_and_h450_face' + this.tv().poster_path)
}
