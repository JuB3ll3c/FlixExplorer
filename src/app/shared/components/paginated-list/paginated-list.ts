import { ChangeDetectionStrategy, Component, input, output, signal, computed } from '@angular/core';
import { MediaCardComponent } from "../media-card/media-card.component";
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import { InfiniteScrollDirective } from '../../directives/infinite-scroll.directive';

@Component({
  selector: 'app-paginated-list',
  imports: [MediaCardComponent, InfiniteScrollDirective, MatProgressSpinner],
  templateUrl: './paginated-list.html',
  styleUrl: './paginated-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginatedListComponent<T> {
  datas = input.required<T[] | null>();
  title = input.required<keyof T>();
  thumbnail = input.required<keyof T>();
  onCLickDetails = output<T>()
  isLoading = input.required();
  onLoadNextPage = output();

  loadNextPage() {
    this.onLoadNextPage.emit();
  }
}