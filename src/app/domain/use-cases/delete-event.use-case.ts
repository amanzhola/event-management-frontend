
import type { EventRepository } from '../repositories/event.repository';

export class DeleteEventUseCase {

  constructor(
    private readonly repository: EventRepository
  ) {}

  execute(id: number): Promise<void> {
    return this.repository.delete(id);
  }

}
