import {
  Component,
  inject
} from '@angular/core';

import {
  GREETING_SERVICE
} from './greeting.service';

import {
  EventStore
} from './presentation/stores/event.store';

import {
  EventCard
} from './presentation/components/event-card/event-card';

@Component({
  selector: 'app-root',
  imports: [EventCard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  private readonly greetingService = inject(GREETING_SERVICE);

  private readonly eventStore = inject(EventStore);

  protected readonly greeting =
    this.greetingService.getGreeting();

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
