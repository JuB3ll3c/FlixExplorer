import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { MediaTv, MediaMovie, TmdbPageResponse, MovieDetail, TVShowDetail, ResultWatchProvider, Media } from '../models/tmdb.types';
import { map, Observable, tap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TmdbService {
  private http = inject(HttpClient);
  private baseUrl = environment.tmdb.baseUrl;
  private headers = new HttpHeaders({
    Authorization: `Bearer ${environment.tmdb.apiKey}`,
    'Content-Type': 'application/json'
  });
  private baseUrlImage = environment.tmdb.imageBaseUrl;
  private providers = ['Netflix', 'Amazon Prime Video', 'Disney Plus', 'Apple TV', 'Canal+', 'HBO Max']

  // Le terme tapé dans la navbar
  query = signal<string>('');
  // Les résultats fusionnés
  searchResults = signal<Media[]>([]);
  // État de chargement
  isLoading = signal<boolean>(false);

  mediaListMovieTrending = toSignal(
    this.http.get<TmdbPageResponse<MediaMovie>>(`${this.baseUrl}/trending/movie/week`, { headers: this.headers }).pipe(
      map((data: TmdbPageResponse<MediaMovie>) => data.results.map(movie => ({
        ...movie,
        poster_full_path: `${this.baseUrlImage}${movie.poster_path}`
      })))
    )
  );

  mediaListTvTrending = toSignal(
    this.http.get<TmdbPageResponse<MediaTv>>(`${this.baseUrl}/trending/tv/week`, { headers: this.headers }).pipe(
      map((data: TmdbPageResponse<MediaTv>) => data.results.map(movie => ({
        ...movie,
        poster_full_path: `${this.baseUrlImage}${movie.poster_path}`
      })))
    )
  );

  getMovieDetails(movieId: string) {
    return this.http.get<MovieDetail>(`${this.baseUrl}/movie/${movieId}?language=fr`, { headers: this.headers });
  }
  getTvDetails(tvId: string) {
    return this.http.get<TVShowDetail>(`${this.baseUrl}/tv/${tvId}?language=fr`, { headers: this.headers });
  }

  getWatchProviders() {
    return this.http.get<ResultWatchProvider>(`${this.baseUrl}/watch/providers/tv?language=FR`, { headers: this.headers }).pipe(
      map((data) => {
        // 1. On filtre d'abord par votre liste
        const filtered = data.results.filter(provider =>
          this.providers.includes(provider.provider_name)
        );

        // 2. On élimine les doublons basés sur le provider_name
        // On utilise le nom comme clé unique dans le Map
        return [...new Map(filtered.map(item => [item.provider_name, item])).values()];
      })
    );
  }

  getTvListByProviderId(providerId: string, page?: number): Observable<MediaTv[]> {
    const currentPage = page ? page : 1;
    return this.http.get<TmdbPageResponse<MediaTv>>(`${this.baseUrl}/discover/tv?language=fr-CH&sort_by=popularity.desc&watch_region=${this.getWatchRegion(providerId)}&with_watch_providers=${providerId}&page=${currentPage}`, { headers: this.headers }).pipe(
      map((data: TmdbPageResponse<MediaTv>) => data.results.map(movie => ({
        ...movie,
        poster_full_path: `${this.baseUrlImage}${movie.poster_path}`
      })))
    );
  }

  getMovieListByProviderId(providerId: string, page?: number): Observable<MediaMovie[]> {
    const currentPage = page ? page : 1;
    return this.http.get<TmdbPageResponse<MediaMovie>>(`${this.baseUrl}/discover/movie?language=fr-CH&sort_by=popularity.desc&watch_region=${this.getWatchRegion(providerId)}&with_watch_providers=${providerId}&page=${currentPage}`, { headers: this.headers }).pipe(
      map((data: TmdbPageResponse<MediaMovie>) => data.results.map(movie => ({
        ...movie,
        poster_full_path: `${this.baseUrlImage}${movie.poster_path}`
      })))
    );
  }

  getMovieTheater(page?: number): Observable<MediaMovie[]> {
    const currentPage = page ? page : 1;
    return this.http.get<TmdbPageResponse<MediaMovie>>(`${this.baseUrl}/movie/now_playing?language=fr-CH&page=${currentPage}&region=CH`, { headers: this.headers }).pipe(
      map((data: TmdbPageResponse<MediaMovie>) => data.results.map(movie => ({
        ...movie,
        poster_full_path: `${this.baseUrlImage}${movie.poster_path}`
      })))
    );
  }

  searchMoviebyName(page?: number): Observable<MediaMovie[]> {
    const currentPage = page ? page : 1;
    return this.http.get<TmdbPageResponse<MediaMovie>>(`${this.baseUrl}/search/movie?language=fr-CH&region=CH&page=${currentPage}&query=${this.query()}`, { headers: this.headers }).pipe(
      map((data: TmdbPageResponse<MediaMovie>) => data.results.map(movie => ({
        ...movie,
        poster_full_path: `${this.baseUrlImage}${movie.poster_path}`,
        title_name: movie.title
      })))
    );
  }

  searchTvbyName(page?: number): Observable<MediaTv[]> {
    const currentPage = page ? page : 1;
    return this.http.get<TmdbPageResponse<MediaTv>>(`${this.baseUrl}/search/tv?language=fr-CH&region=CH&page=${currentPage}&query=${this.query()}`, { headers: this.headers }).pipe(
      map((data: TmdbPageResponse<MediaTv>) => data.results.map(tv => ({
        ...tv,
        poster_full_path: `${this.baseUrlImage}${tv.poster_path}`,
        title_name: tv.name
      })))
    );
  }

  private getWatchRegion(providerId: string) {
    //If it's HBO Max, return US
    if (providerId === '1899') return 'US';
    return 'CH';
  }
}
