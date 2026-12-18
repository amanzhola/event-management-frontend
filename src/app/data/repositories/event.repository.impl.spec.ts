
import { EventRepositoryImpl } from './event.repository.impl';

import {
  InMemoryEventDataSource
} from '../data-sources/in-memory-event.data-source';

import type {
  CreateEvent
} from '../../domain/models/event';

describe('EventRepositoryImpl', () => {

  let repository: EventRepositoryImpl;
  let dataSource: InMemoryEventDataSource;

  const event: CreateEvent = {
    title: 'Team Meeting',
    description: null,
    startAt: new Date('2026-12-21T05:00:00.000Z'),
    endAt: new Date('2026-12-21T06:00:00.000Z')
  };

  beforeEach(() => {

    dataSource = new InMemoryEventDataSource();

    repository = new EventRepositoryImpl(dataSource);

  });

  it('should create an event and convert its dates', async () => {

    const created = await repository.create(event);

    expect(created.id).toBe(1);
    expect(created.startAt).toBeInstanceOf(Date);

    const stored = await dataSource.getById(created.id);

    expect(stored?.startAt).toBe(
      event.startAt.toISOString()
    );

  });

  it('should return domain models', async () => {

    await repository.create(event);

    const events = await repository.getAll();

    expect(events).toHaveLength(1);
    expect(events[0].startAt).toBeInstanceOf(Date);

  });

  it('should find an event by ID', async () => {

    const created = await repository.create(event);

    expect(
      await repository.getById(created.id)
    ).toEqual(created);

  });

  it('should return null for an unknown ID', async () => {

    expect(await repository.getById(999)).toBeNull();

  });

  it('should update an event', async () => {

    const created = await repository.create(event);

    await repository.update(created.id, {
      ...event,
      title: 'Updated Meeting'
    });

    const updated = await repository.getById(created.id);

    expect(updated?.title).toBe('Updated Meeting');

  });

  it('should delete an event', async () => {

    const created = await repository.create(event);

    await repository.delete(created.id);

    expect(await repository.getAll()).toEqual([]);

  });

});
