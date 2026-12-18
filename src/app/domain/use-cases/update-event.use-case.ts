
import type { UpdateEvent } from '../models/event';
import type { EventRepository } from '../repositories/event.repository';
import { validateEvent } from './validate-event';

export class UpdateEventUseCase {

  constructor(
    private readonly repository: EventRepository
  ) {}

  async execute(
    id: number,
    event: UpdateEvent
  ): Promise<void> {

    validateEvent(event);

    return this.repository.update(id, event);

  }

}
