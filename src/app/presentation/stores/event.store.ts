import {
  Injectable,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  toObservable,
  toSignal
} from '@angular/core/rxjs-interop';

import {
  debounceTime,
  distinctUntilChanged,
  map
} from 'rxjs';

import type {
  Event,
  CreateEvent
} from '../../domain/models/event';

import {
  GetEventsUseCase
} from '../../domain/use-cases/get-events.use-case';

import {
  CreateEventUseCase
} from '../../domain/use-cases/create-event.use-case';

import {
  DeleteEventUseCase
} from '../../domain/use-cases/delete-event.use-case';

import {
  getErrorMessage,
  isHttpNotFound
} from '../../core/http/http-error-message';

@Injectable({
  providedIn: 'root'
})
export class EventStore {

  private readonly getEventsUseCase = inject(GetEventsUseCase);

  private readonly createEventUseCase = inject(CreateEventUseCase);

  private readonly deleteEventUseCase = inject(DeleteEventUseCase);

  private readonly _events = signal<readonly Event[]>([]);

  private readonly _loading = signal(false);

  private readonly _error = signal<string | null>(null);

  private readonly _searchQuery = signal('');

  readonly events = this._events.asReadonly();

  readonly loading = this._loading.asReadonly();

  readonly error = this._error.asReadonly();

  readonly searchQuery = this._searchQuery.asReadonly();

  readonly eventCount = computed(
    () => this.events().length
  );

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

  readonly filteredEvents = computed(() => {
    const query = this.debouncedSearchQuery();

    return this.events().filter(
      event => event.title.toLowerCase().includes(query)
    );
  });

  readonly filteredEventCount = computed(
    () => this.filteredEvents().length
  );

  setSearchQuery(query: string): void {
    this._searchQuery.set(query);
  }

  async loadEvents(): Promise<void> {

    this._loading.set(true);
    this._error.set(null);

    try {
      this._events.set(
        await this.getEventsUseCase.execute()
      );
    } catch (error) {
      this._error.set(
        getErrorMessage(error)
      );
    } finally {
      this._loading.set(false);
    }

  }

  async createEvent(event: CreateEvent): Promise<void> {

    this._loading.set(true);
    this._error.set(null);

    try {
      const createdEvent =
        await this.createEventUseCase.execute(event);

      this._events.update(
        events => [...events, createdEvent]
      );

    } catch (error) {
      this._error.set(
        getErrorMessage(error)
      );
    } finally {
      this._loading.set(false);
    }

  }

  async deleteEvent(id: number): Promise<void> {

    this._loading.set(true);

    this._error.set(null);

    try {

      await this.deleteEventUseCase.execute(id);

      this._events.update(events =>
        events.filter(event => event.id !== id)
      );

    } catch (error) {

      if (isHttpNotFound(error)) {

        this._events.update(events =>
          events.filter(event => event.id !== id)
        );

      }

      this._error.set(
        getErrorMessage(error)
      );

    } finally {

      this._loading.set(false);

    }

  }

}
