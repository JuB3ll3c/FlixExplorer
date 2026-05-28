import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-platforms',
  imports: [MatToolbarModule,
    MatButtonModule, RouterLink, RouterOutlet],
  templateUrl: './platforms.component.html',
  styleUrl: './platforms.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformsComponent {
  private activatedRoute = inject(ActivatedRoute);
  providerId = signal('');

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.providerId.set(params['id']);
    });
  }
}