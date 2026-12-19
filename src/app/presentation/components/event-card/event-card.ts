import {
  Component,
  input,
  output
} from '@angular/core';

import type {
  Event
} from '../../../domain/models/event';

@Component({
  selector: 'app-event-card',
  templateUrl: './event-card.html',
  styleUrl: './event-card.scss'
})
export class EventCard {

  readonly event = input.required<Event>();

  readonly loading = input(false);

  readonly deleteRequested = output<number>();

  protected requestDelete(): void {
    this.deleteRequested.emit(
      this.event().id
    );
  }

}
