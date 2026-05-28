import { ChangeDetectionStrategy, Component, inject, input, Signal, signal } from '@angular/core';
import { PaginatedListComponent } from "../../../shared/components/paginated-list/paginated-list";
import { MediaMovie, MediaTv } from '../../../core/models/tmdb.types';
import { ActivatedRoute, Router } from '@angular/router';
import { TmdbService } from '../../../core/services/tmdb.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-movie-platforms',
  imports: [PaginatedListComponent],
  templateUrl: './movie-platform.component.html',
  styleUrl: './movie-platform.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoviePlatformsComponent {
  router = inject(Router);
  tmdbService = inject(TmdbService);
  private activatedRoute = inject(ActivatedRoute);

  movieList = signal<MediaMovie[]>([]);
  providerId = signal('');
  isLoading = signal(false);
  private page = 2;
  private subs = new Subscription();
  
  constructor(){
    this.activatedRoute.parent?.params.subscribe((params) => {
      this.providerId.set(params['id']);
      this.movieList.set([]);
      this.page = 2;
      this.loadData();
    });
  }

  private loadData() {
    this.tmdbService.getMovieListByProviderId(this.providerId()).subscribe(data => {
      this.movieList.set(data);
    });
  }
  navigateTodetails(media: MediaMovie) {
    let urlRedirect = "/details/"
    this.router.navigate([`${urlRedirect}tv/${media.id}`]);
  }

  loadNextPage() {
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.tmdbService.getMovieListByProviderId(this.providerId(), this.page).subscribe({
      next: (res) => {
        this.movieList.set([...this.movieList(), ...res]);
        this.page++;
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  ngOnDestroy(){
    this.subs.unsubscribe();
  }

}