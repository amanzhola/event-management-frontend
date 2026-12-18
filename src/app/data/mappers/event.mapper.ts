
import type {
  Event,
  CreateEvent,
  UpdateEvent
} from '../../domain/models/event';

import type {
  EventDto,
  CreateEventDto,
  UpdateEventDto
} from '../dto/event.dto';

export class EventMapper {

  static toDomain(dto: EventDto): Event {

    return {
      id: dto.id,
      title: dto.title,
      description: dto.description,
      startAt: new Date(dto.startAt),
      endAt: new Date(dto.endAt)
    };

  }

  static toCreateDto(event: CreateEvent): CreateEventDto {

    return {
      title: event.title,
      description: event.description,
      startAt: event.startAt.toISOString(),
      endAt: event.endAt.toISOString()
    };

  }

  static toUpdateDto(event: UpdateEvent): UpdateEventDto {

    return {
      title: event.title,
      description: event.description,
      startAt: event.startAt.toISOString(),
      endAt: event.endAt.toISOString()
    };

  }

}
