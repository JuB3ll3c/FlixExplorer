import { MatSpinner } from '@angular/material/progress-spinner';
import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule, RouterLink, Router } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb.service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, forkJoin, of, Subject, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private router = inject(Router);
  service = inject(TmdbService);

  appName = 'Flix Explorer';

  platforms = toSignal(this.service.getWatchProviders());

  constructor(){
    toObservable(this.service.query).pipe(
    debounceTime(400),
    distinctUntilChanged(),
    tap(() => this.service.isLoading.set(true)),
    switchMap(q => {
      if (!q) return of({ movies: [], tvs: [] });

      // On lance la redirection dès qu'on commence à chercher
      if (this.router.url !== '/search') {
        this.router.navigate(['/search']);
      }

      return forkJoin({
        movies: this.service.searchMoviebyName(1),
        tvs: this.service.searchTvbyName(1)
      });
    })
  ).subscribe(all => {
      const combined = [...all.movies, ...all.tvs]
        .sort((a, b) => b.popularity - a.popularity);
      this.service.searchResults.set(combined);
      this.service.isLoading.set(false);
    });
  }


  goHome() {
    this.router.navigate(['/home']);
  }

  goToPlatform(providerId: number) {
    this.router.navigate([`platform/${providerId}`]);
  }

  goToTheatre() {
    this.router.navigate(['theatre']);
  }

  updateQuery(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.service.query.set(val);
  }
}
