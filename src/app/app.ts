
import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import { GREETING_SERVICE } from './greeting.service';

import type { Event } from './domain/models/event';

import {
  GetEventsUseCase
} from './domain/use-cases/get-events.use-case';

import {
  CreateEventUseCase
} from './domain/use-cases/create-event.use-case';

import {
  DeleteEventUseCase
} from './domain/use-cases/delete-event.use-case';

import {
  toObservable,
  toSignal
} from '@angular/core/rxjs-interop';

import {
  debounceTime,
  distinctUntilChanged,
  map
} from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  private readonly greetingService = inject(GREETING_SERVICE);

  private readonly getEventsUseCase = inject(GetEventsUseCase);

  private readonly createEventUseCase = inject(CreateEventUseCase);

  private readonly deleteEventUseCase = inject(DeleteEventUseCase);

  protected readonly greeting = this.greetingService.getGreeting();

  protected readonly events = signal<Event[]>([]);

  protected readonly eventCount = computed(
    () => this.events().length
  );

  protected readonly loading = signal(false);

  protected readonly error = signal<string | null>(null);

  protected readonly searchQuery = signal('');

  private readonly searchQuery$ = toObservable(
    this.searchQuery
  ).pipe(
    map(query => query.trim().toLowerCase()),
    debounceTime(300),
    distinctUntilChanged()
  );	  

  private readonly debouncedSearchQuery = toSignal(
    this.searchQuery$,
    { initialValue: '' }
  );

  protected readonly filteredEvents = computed(() => {
    const query = this.debouncedSearchQuery();

    return this.events().filter(
      event => event.title.toLowerCase().includes(query)
    );
  });  

  protected readonly filteredEventCount = computed(
    () => this.filteredEvents().length
  );

  protected setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  protected async loadEvents(): Promise<void> {

    this.loading.set(true);
    this.error.set(null);

    try {
      this.events.set(
        await this.getEventsUseCase.execute()
      );
    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      this.loading.set(false);
    }

  }

  protected async addSampleEvent(): Promise<void> {

    this.loading.set(true);
    this.error.set(null);

    try {
      const event = await this.createEventUseCase.execute({
        title: 'Team Meeting',
        description: null,
        startAt: new Date('2026-12-21T05:00:00.000Z'),
        endAt: new Date('2026-12-21T06:00:00.000Z')
      });

      this.events.update(events => [...events, event]);

    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      this.loading.set(false);
    }

  }

  protected async deleteEvent(id: number): Promise<void> {

    this.loading.set(true);
    this.error.set(null);

    try {
      await this.deleteEventUseCase.execute(id);

      this.events.update(
        events => events.filter(event => event.id !== id)
      );

    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      this.loading.set(false);
    }

  }

}

