import { ChangeDetectionStrategy, Component, inject, input, Signal, signal } from '@angular/core';
import { PaginatedListComponent } from "../../../shared/components/paginated-list/paginated-list";
import { MediaTv } from '../../../core/models/tmdb.types';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSpinner } from '@angular/material/progress-spinner';
import { InfiniteScrollDirective } from '../../../shared/directives/infinite-scroll.directive';
import { TmdbService } from '../../../core/services/tmdb.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tv-platforms',
  imports: [PaginatedListComponent],
  templateUrl: './tv-platform.component.html',
  styleUrl: './tv-platform.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TvPlatformsComponent {
  router = inject(Router);
  tmdbService = inject(TmdbService);
  private activatedRoute = inject(ActivatedRoute);

  tvList = signal<MediaTv[]>([]);
  providerId = signal('');
  isLoading = signal(false);
  private page = 2;
  private subs = new Subscription();

  constructor(){
    this.activatedRoute.parent?.params.subscribe((params) => {
      this.providerId.set(params['id']);
      this.tvList.set([]);
      this.page = 2;
      this.loadData();
    });
  }

  private loadData() {
    this.tmdbService.getTvListByProviderId(this.providerId()).subscribe(data => {
      this.tvList.set(data);
    });
  }
  
  navigateTodetails(media: MediaTv) {
    let urlRedirect = "/details/"
    this.router.navigate([`${urlRedirect}tv/${media.id}`]);
  }

  loadNextPage() {
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.tmdbService.getTvListByProviderId(this.providerId(), this.page).subscribe({
      next: (res) => {
        this.tvList.set([...this.tvList(), ...res]);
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