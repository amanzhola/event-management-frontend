
import type {
  EventDto,
  CreateEventDto,
  UpdateEventDto
} from '../dto/event.dto';

import type { EventDataSource } from './event.data-source';

export class InMemoryEventDataSource implements EventDataSource {

  private events: EventDto[] = [];

  private nextId = 1;

  async getAll(): Promise<EventDto[]> {

    return this.events.map(event => ({ ...event }));

  }

  async getById(id: number): Promise<EventDto | null> {

    const event = this.events.find(event => event.id === id);

    return event ? { ...event } : null;

  }

  async create(event: CreateEventDto): Promise<EventDto> {

    const createdEvent: EventDto = {
      ...event,
      id: this.nextId++
    };

    this.events.push(createdEvent);

    return { ...createdEvent };

  }

  async update(
    id: number,
    event: UpdateEventDto
  ): Promise<void> {

    const index = this.events.findIndex(item => item.id === id);

    if (index === -1) {
      throw new Error(`Event with id ${id} was not found`);
    }

    this.events[index] = {
      ...event,
      id
    };

  }

  async delete(id: number): Promise<void> {

    const index = this.events.findIndex(event => event.id === id);

    if (index === -1) {
      throw new Error(`Event with id ${id} was not found`);
    }

    this.events.splice(index, 1);

  }

}
