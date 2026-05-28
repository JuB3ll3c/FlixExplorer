import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule, RouterLink, Router } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb.service';
import { MatSpinner } from '@angular/material/progress-spinner';
import { PaginatedListComponent } from '../../shared/components/paginated-list/paginated-list';
import { Media } from '../../core/models/tmdb.types';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-search-results',
    imports: [PaginatedListComponent, RouterModule,
        FormsModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatInputModule],
    templateUrl: './search-results.html',
    styleUrl: './search-results.css',
})
export class SearchResultsComponent {
    router = inject(Router);
    service = inject(TmdbService);

    isLoading = signal(false);
    private page = 2;

    navigateTodetails(media: Media) {
        let urlRedirect = "/details/"
        if (media.media_type === 'movie') {
            this.router.navigate([`${urlRedirect}movie/${media.id}`]);
        } else {
            this.router.navigate([`${urlRedirect}tv/${media.id}`]);
        }
    }

    loadNextPage() {
        if (this.isLoading()) return;

        this.isLoading.set(true);

        forkJoin({
            movies: this.service.searchMoviebyName(this.page),
            tvs: this.service.searchTvbyName(this.page)
        }).subscribe({
            next: (all) => {
                this.service.searchResults.update(currentItems =>  [...currentItems,...all.movies, ...all.tvs]
                    .sort((a, b) => b.popularity - a.popularity));
                this.page++;
                this.isLoading.set(false);
            },
            error: () => this.isLoading.set(false)
        });
    }
}