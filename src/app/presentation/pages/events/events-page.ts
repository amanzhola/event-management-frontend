import {
  Component,
  inject
} from '@angular/core';

import { EventStore } from '../../stores/event.store';

import { EventCard } from '../../components/event-card/event-card';

import { MatButtonModule } from '@angular/material/button';

import { MatIconModule } from '@angular/material/icon';

import { MatFormFieldModule } from '@angular/material/form-field';

import { MatInputModule } from '@angular/material/input';

import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-events-page',
  imports: [
    EventCard,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule
  ],
  templateUrl: './events-page.html',
  styleUrl: './events-page.scss'
})
export class EventsPage {

  private readonly eventStore = inject(EventStore);

  protected readonly eventCount =
    this.eventStore.eventCount;

  protected readonly loading =
    this.eventStore.loading;

  protected readonly error =
    this.eventStore.error;

  protected readonly searchQuery =
    this.eventStore.searchQuery;

  protected readonly filteredEvents =
    this.eventStore.filteredEvents;

  protected readonly filteredEventCount =
    this.eventStore.filteredEventCount;

  protected setSearchQuery(query: string): void {
    this.eventStore.setSearchQuery(query);
  }

  protected loadEvents(): Promise<void> {
    return this.eventStore.loadEvents();
  }

  protected addSampleEvent(): Promise<void> {

    return this.eventStore.createEvent({
      title: 'Team Meeting',
      description: null,
      startAt: new Date('2026-12-21T05:00:00.000Z'),
      endAt: new Date('2026-12-21T06:00:00.000Z')
    });

  }

  protected deleteEvent(id: number): Promise<void> {
    return this.eventStore.deleteEvent(id);
  }

}
