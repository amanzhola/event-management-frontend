
import type { Event } from '../models/event';
import type { EventRepository } from '../repositories/event.repository';

export class GetEventByIdUseCase {

  constructor(
    private readonly repository: EventRepository
  ) {}

  execute(id: number): Promise<Event | null> {
    return this.repository.getById(id);
  }

}
