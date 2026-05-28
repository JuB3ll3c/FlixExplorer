import { Component, inject, input } from '@angular/core';
import { MediaCarouselComponent } from "../../shared/components/media-carousel/media-carousel.component";
import { TmdbService } from '../../core/services/tmdb.service';
import { MediaMovie, MediaTv } from '../../core/models/tmdb.types';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home.component',
  imports: [MediaCarouselComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  standalone: true,
})

export class HomeComponent {
  tmdbService = inject(TmdbService);
  router = inject(Router);

  navigateTodetails(media: MediaMovie | MediaTv){
    let urlRedirect = "/details/"
    
    if(media.media_type === "tv"){
      this.router.navigate([`${urlRedirect}tv/${media.id}`]);
    }else if(media.media_type === "movie"){
      this.router.navigate([`${urlRedirect}movie/${media.id}`]);
    }
  }
}
