import {
  Component,
  input,
  output
} from '@angular/core';

import {
  DatePipe
} from '@angular/common';

import type {
  Event
} from '../../../domain/models/event';

import { MatCardModule } from '@angular/material/card';

import { MatButtonModule } from '@angular/material/button';

import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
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
