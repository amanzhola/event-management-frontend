
import type {
  Event,
  CreateEvent,
  UpdateEvent
} from '../../domain/models/event';

import type {
  EventRepository
} from '../../domain/repositories/event.repository';

import type {
  EventDataSource
} from '../data-sources/event.data-source';

import { EventMapper } from '../mappers/event.mapper';

export class EventRepositoryImpl implements EventRepository {

  constructor(
    private readonly dataSource: EventDataSource
  ) {}

  async getAll(): Promise<Event[]> {

    const dtos = await this.dataSource.getAll();

    return dtos.map(dto => EventMapper.toDomain(dto));

  }

  async getById(id: number): Promise<Event | null> {

    const dto = await this.dataSource.getById(id);

    return dto === null
      ? null
      : EventMapper.toDomain(dto);

  }

  async create(event: CreateEvent): Promise<Event> {

    const dto = EventMapper.toCreateDto(event);

    const createdDto = await this.dataSource.create(dto);

    return EventMapper.toDomain(createdDto);

  }

  update(
    id: number,
    event: UpdateEvent
  ): Promise<void> {

    const dto = EventMapper.toUpdateDto(event);

    return this.dataSource.update(id, dto);

  }

  delete(id: number): Promise<void> {

    return this.dataSource.delete(id);

  }

}
