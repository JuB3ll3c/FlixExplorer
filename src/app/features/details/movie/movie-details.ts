import { ChangeDetectionStrategy, Component, computed, effect, input } from '@angular/core';
import { MovieDetail } from '../../../core/models/tmdb.types';
import { MediaDetails } from "../../../shared/components/media-details/media-details";
import { DatePipe } from '@angular/common';
import { RuntimePipe } from '../../../shared/pipes/runtime-pipe';
import { VoteAveragePipe } from '../../../shared/pipes/vote-average-pipe';

@Component({
  selector: 'app-movie-details',
  imports: [MediaDetails, DatePipe, RuntimePipe, VoteAveragePipe],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetails { 
  movie = input.required<MovieDetail>();
  posterUrl = computed(() => 'https://media.themoviedb.org/t/p/w300_and_h450_face' + this.movie().poster_path)
}
