import { ChangeDetectionStrategy, Component, inject, input, Signal, signal } from '@angular/core';
import { PaginatedListComponent } from "../../../shared/components/paginated-list/paginated-list";
import { MediaMovie, MediaTv } from '../../../core/models/tmdb.types';
import { ActivatedRoute, Router } from '@angular/router';
import { TmdbService } from '../../../core/services/tmdb.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-theatre',
  imports: [PaginatedListComponent],
  templateUrl: './theatre.component.html',
  styleUrl: './theatre.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TheatreComponent {
  router = inject(Router);
  tmdbService = inject(TmdbService);
  private activatedRoute = inject(ActivatedRoute);

  movieList = signal<MediaMovie[]>([]);
  providerId = signal('');
  isLoading = signal(false);
  private page = 2;
  private subs = new Subscription();
  
  constructor(){
    this.movieList.set([]);
    this.page = 2;
    this.loadData();
  }

  private loadData() {
    this.tmdbService.getMovieTheater().subscribe(data => {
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
    this.tmdbService.getMovieTheater(this.page).subscribe({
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