
import { EventMapper } from './event.mapper';

import type { EventDto } from '../dto/event.dto';

describe('EventMapper', () => {

  const dto: EventDto = {
    id: 1,
    title: 'Team Meeting',
    description: null,
    startAt: '2026-12-21T05:00:00.000Z',
    endAt: '2026-12-21T06:00:00.000Z'
  };

  it('should convert DTO to domain model', () => {

    const event = EventMapper.toDomain(dto);

    expect(event).toEqual({
      ...dto,
      startAt: new Date(dto.startAt),
      endAt: new Date(dto.endAt)
    });

    expect(event.startAt).toBeInstanceOf(Date);
    expect(event.endAt).toBeInstanceOf(Date);

  });

  it('should convert domain model to create DTO', () => {

    const event = EventMapper.toDomain(dto);

    const result = EventMapper.toCreateDto(event);

    expect(result).toEqual({
      title: dto.title,
      description: dto.description,
      startAt: dto.startAt,
      endAt: dto.endAt
    });

  });

  it('should convert domain model to update DTO', () => {

    const event = EventMapper.toDomain(dto);

    const result = EventMapper.toUpdateDto(event);

    expect(result).toEqual({
      title: dto.title,
      description: dto.description,
      startAt: dto.startAt,
      endAt: dto.endAt
    });

  });

});
