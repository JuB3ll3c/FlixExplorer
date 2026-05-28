import { Component, ElementRef, inject, input, output, ViewChild } from '@angular/core';
import { MediaCardComponent } from '../media-card/media-card.component';

@Component({
  selector: 'app-media-carousel',
  imports: [MediaCardComponent],
  templateUrl: './media-carousel.component.html',
  styleUrl: './media-carousel.component.css',
})
export class MediaCarouselComponent<T> {

  platform = input.required<string>();
  data = input.required<T[]>();
  title = input.required<keyof T>();
  thumbnail = input.required<keyof T>();

  onCLickDetails = output<T>();

  @ViewChild('scrollContainer', { static: false })
  scrollContainer!: ElementRef<HTMLDivElement>;

  scrollRight() {
    const container = this.scrollContainer.nativeElement;
    const cardWidth = container.firstElementChild?.clientWidth ?? 250;
    container.scrollLeft += cardWidth + 12; // + gap
  }

  scrollLeft() {
    const container = this.scrollContainer.nativeElement;
    const cardWidth = container.firstElementChild?.clientWidth ?? 250;
    container.scrollLeft -= cardWidth + 12; // + gap
  }
  onWheel(event: WheelEvent) {
    const container = this.scrollContainer.nativeElement;

    // Empêche le navigateur de traiter le deltaX comme un scroll horizontal
    // et laisse le scroll vertical se faire normalement
    if (Math.abs(event.deltaY) > 0) {
      // rien à faire, scroll vertical normal
      return;
    }
  }
}
