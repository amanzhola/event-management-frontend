
import type { Event, CreateEvent } from '../models/event';
import type { EventRepository } from '../repositories/event.repository';
import { validateEvent } from './validate-event';

export class CreateEventUseCase {

  constructor(
    private readonly repository: EventRepository
  ) {}

  async execute(event: CreateEvent): Promise<Event> {

    validateEvent(event);

    return this.repository.create(event);

  }

}
