import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { inject } from '@angular/core';
import { TmdbService } from './core/services/tmdb.service';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: "full"},
    {path: 'home', component: HomeComponent},
    {path: 'details/movie/:id',
        loadComponent: () => import('./features/details/movie/movie-details').then((m) => m.MovieDetails),
        resolve: {movie: movieDetailsResolver},
    },
    {path: 'details/tv/:id',
        loadComponent: () => import('./features/details/tv/tv-details').then((m) => m.TvDetails),
        resolve: {tv: tvDetailsResolver},
    },
    {path: 'platform/:id',
      loadComponent: () => import('./features/platforms/platforms.component').then((m) => m.PlatformsComponent),
      children: [
        {
          path: "tv", 
          loadComponent: () => import('./features/platforms/tv/tv-platform.component').then((m) => m.TvPlatformsComponent),
        },
        {
          path: "movie", 
          loadComponent: () => import('./features/platforms/movie/movie-platform.component').then((m) => m.MoviePlatformsComponent)},
        {path: "**", redirectTo: "tv"}
      ]
    },
    {
      path: 'theatre',
      loadComponent: () => import('./features/platforms/theatre/theatre.component').then((m) => m.TheatreComponent)
    },
    {
      path: 'search',
      loadComponent: () => import('./features/search/search-results').then((m) => m.SearchResultsComponent)
    }
];

function movieDetailsResolver(route: ActivatedRouteSnapshot) {
  const movieId =  route.paramMap.get("id") ?? "";
  const movie = inject(TmdbService).getMovieDetails(movieId)
  return movie;
}

function tvDetailsResolver(route: ActivatedRouteSnapshot) {
  const tvId =  route.paramMap.get("id") ?? "";
  return inject(TmdbService).getTvDetails(tvId);
}