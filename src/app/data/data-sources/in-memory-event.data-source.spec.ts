
import {
  InMemoryEventDataSource
} from './in-memory-event.data-source';

import type {
  CreateEventDto
} from '../dto/event.dto';

describe('InMemoryEventDataSource', () => {

  let dataSource: InMemoryEventDataSource;

  const dto: CreateEventDto = {
    title: 'Team Meeting',
    description: null,
    startAt: '2026-12-21T05:00:00.000Z',
    endAt: '2026-12-21T06:00:00.000Z'
  };

  beforeEach(() => {

    dataSource = new InMemoryEventDataSource();

  });

  it('should start with an empty storage', async () => {

    expect(await dataSource.getAll()).toEqual([]);

  });

  it('should create events with unique IDs', async () => {

    const first = await dataSource.create(dto);
    const second = await dataSource.create(dto);

    expect(first.id).toBe(1);
    expect(second.id).toBe(2);

    expect(await dataSource.getAll()).toHaveLength(2);

  });

  it('should find an event by ID', async () => {

    const created = await dataSource.create(dto);

    expect(
      await dataSource.getById(created.id)
    ).toEqual(created);

  });

  it('should return null for an unknown ID', async () => {

    expect(await dataSource.getById(999)).toBeNull();

  });

  it('should update an existing event', async () => {

    const created = await dataSource.create(dto);

    await dataSource.update(created.id, {
      ...dto,
      title: 'Updated Meeting'
    });

    const updated = await dataSource.getById(created.id);

    expect(updated?.title).toBe('Updated Meeting');
    expect(updated?.id).toBe(created.id);

  });

  it('should delete an existing event', async () => {

    const created = await dataSource.create(dto);

    await dataSource.delete(created.id);

    expect(await dataSource.getAll()).toEqual([]);

  });

  it('should reject updating an unknown event', async () => {

    await expect(
      dataSource.update(999, dto)
    ).rejects.toThrow('Event with id 999 was not found');

  });

  it('should reject deleting an unknown event', async () => {

    await expect(
      dataSource.delete(999)
    ).rejects.toThrow('Event with id 999 was not found');

  });

  it('should return copies of stored events', async () => {

    const created = await dataSource.create(dto);

    const first = await dataSource.getById(created.id);
    const second = await dataSource.getById(created.id);

    expect(first).toEqual(second);
    expect(first).not.toBe(second);

  });

});
