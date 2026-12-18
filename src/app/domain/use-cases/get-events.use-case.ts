
import type { Event } from '../models/event';
import type { EventRepository } from '../repositories/event.repository';

export class GetEventsUseCase {

  constructor(
    private readonly repository: EventRepository
  ) {}

  execute(): Promise<Event[]> {
    return this.repository.getAll();
  }

}
