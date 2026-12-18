
import { GetEventsUseCase } from './get-events.use-case';
import { GetEventByIdUseCase } from './get-event-by-id.use-case';
import { CreateEventUseCase } from './create-event.use-case';
import { UpdateEventUseCase } from './update-event.use-case';
import { DeleteEventUseCase } from './delete-event.use-case';

import type { EventRepository } from '../repositories/event.repository';
import type { CreateEvent } from '../models/event';

describe('Event Use Cases', () => {

  let repository: EventRepository;

  const event: CreateEvent = {
    title: 'Team Meeting',
    description: null,
    startAt: new Date('2026-12-21T05:00:00.000Z'),
    endAt: new Date('2026-12-21T06:00:00.000Z')
  };

  const createdEvent = {
    ...event,
    id: 1
  };

  beforeEach(() => {

    repository = {
      getAll: vi.fn().mockResolvedValue([createdEvent]),
      getById: vi.fn().mockResolvedValue(createdEvent),
      create: vi.fn().mockResolvedValue(createdEvent),
      update: vi.fn().mockResolvedValue(undefined),
      delete: vi.fn().mockResolvedValue(undefined)
    };

  });

  it('should get all events', async () => {

    const useCase = new GetEventsUseCase(repository);

    expect(await useCase.execute()).toEqual([createdEvent]);

    expect(repository.getAll).toHaveBeenCalledTimes(1);

  });

  it('should get an event by ID', async () => {

    const useCase = new GetEventByIdUseCase(repository);

    expect(await useCase.execute(1)).toEqual(createdEvent);

    expect(repository.getById).toHaveBeenCalledWith(1);

  });

  it('should create a valid event', async () => {

    const useCase = new CreateEventUseCase(repository);

    expect(await useCase.execute(event)).toEqual(createdEvent);

    expect(repository.create).toHaveBeenCalledWith(event);

  });

  it('should reject an empty title', async () => {

    const useCase = new CreateEventUseCase(repository);

    await expect(useCase.execute({
      ...event,
      title: '   '
    })).rejects.toThrow('Event title must not be empty');

    expect(repository.create).not.toHaveBeenCalled();

  });

  it('should reject invalid dates', async () => {

    const useCase = new CreateEventUseCase(repository);

    await expect(useCase.execute({
      ...event,
      startAt: new Date('invalid')
    })).rejects.toThrow('Event dates must be valid');

    expect(repository.create).not.toHaveBeenCalled();

  });

  it('should reject an invalid time range', async () => {

    const useCase = new CreateEventUseCase(repository);

    await expect(useCase.execute({
      ...event,
      endAt: event.startAt
    })).rejects.toThrow(
      'Event end time must be after start time'
    );

    expect(repository.create).not.toHaveBeenCalled();

  });

  it('should update a valid event', async () => {

    const useCase = new UpdateEventUseCase(repository);

    await useCase.execute(1, event);

    expect(repository.update).toHaveBeenCalledWith(1, event);

  });

  it('should reject an invalid update', async () => {

    const useCase = new UpdateEventUseCase(repository);

    await expect(useCase.execute(1, {
      ...event,
      title: ''
    })).rejects.toThrow('Event title must not be empty');

    expect(repository.update).not.toHaveBeenCalled();

  });

  it('should delete an event', async () => {

    const useCase = new DeleteEventUseCase(repository);

    await useCase.execute(1);

    expect(repository.delete).toHaveBeenCalledWith(1);

  });

});
