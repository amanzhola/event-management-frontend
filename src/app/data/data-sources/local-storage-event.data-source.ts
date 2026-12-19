import type {
  EventDto,
  CreateEventDto,
  UpdateEventDto
} from '../dto/event.dto';

import type {
  EventDataSource
} from './event.data-source';

interface StorageState {
  events: EventDto[];
  nextId: number;
}

export class LocalStorageEventDataSource
  implements EventDataSource {

  private readonly storageKey =
    'event-management.events';

  constructor(
    private readonly storage: Storage
  ) {}

  private read(): StorageState {

    const data = this.storage.getItem(
      this.storageKey
    );

    if (data === null) {
      return {
        events: [],
        nextId: 1
      };
    }

    return JSON.parse(data) as StorageState;

  }

  private write(state: StorageState): void {

    this.storage.setItem(
      this.storageKey,
      JSON.stringify(state)
    );

  }

  async getAll(): Promise<EventDto[]> {

    return this.read().events;

  }

  async getById(
    id: number
  ): Promise<EventDto | null> {

    return this.read().events.find(
      event => event.id === id
    ) ?? null;

  }

  async create(
    event: CreateEventDto
  ): Promise<EventDto> {

    const state = this.read();

    const createdEvent: EventDto = {
      ...event,
      id: state.nextId++
    };

    state.events.push(createdEvent);

    this.write(state);

    return createdEvent;

  }

  async update(
    id: number,
    event: UpdateEventDto
  ): Promise<void> {

    const state = this.read();

    const index = state.events.findIndex(
      item => item.id === id
    );

    if (index === -1) {
      throw new Error(
        `Event with id ${id} was not found`
      );
    }

    state.events[index] = {
      ...event,
      id
    };

    this.write(state);

  }

  async delete(id: number): Promise<void> {

    const state = this.read();

    const index = state.events.findIndex(
      event => event.id === id
    );

    if (index === -1) {
      throw new Error(
        `Event with id ${id} was not found`
      );
    }

    state.events.splice(index, 1);

    this.write(state);

  }

}
