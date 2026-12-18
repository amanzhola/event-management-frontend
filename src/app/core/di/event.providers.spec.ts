
import { TestBed } from '@angular/core/testing';

import { EVENT_PROVIDERS } from './event.providers';

import {
  EVENT_DATA_SOURCE,
  EVENT_REPOSITORY
} from './event.tokens';

import {
  InMemoryEventDataSource
} from '../../data/data-sources/in-memory-event.data-source';

import {
  EventRepositoryImpl
} from '../../data/repositories/event.repository.impl';

import {
  GetEventsUseCase
} from '../../domain/use-cases/get-events.use-case';

import {
  GetEventByIdUseCase
} from '../../domain/use-cases/get-event-by-id.use-case';

import {
  CreateEventUseCase
} from '../../domain/use-cases/create-event.use-case';

import {
  UpdateEventUseCase
} from '../../domain/use-cases/update-event.use-case';

import {
  DeleteEventUseCase
} from '../../domain/use-cases/delete-event.use-case';

describe('Event Providers', () => {

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: EVENT_PROVIDERS
    });

  });

  it('should resolve the data source', () => {

    const source = TestBed.inject(EVENT_DATA_SOURCE);

    expect(source).toBeInstanceOf(InMemoryEventDataSource);

  });

  it('should resolve the repository', () => {

    const repository = TestBed.inject(EVENT_REPOSITORY);

    expect(repository).toBeInstanceOf(EventRepositoryImpl);

  });

  it('should reuse the same dependencies', () => {

    expect(TestBed.inject(EVENT_DATA_SOURCE))
      .toBe(TestBed.inject(EVENT_DATA_SOURCE));

    expect(TestBed.inject(EVENT_REPOSITORY))
      .toBe(TestBed.inject(EVENT_REPOSITORY));

    expect(TestBed.inject(GetEventsUseCase))
      .toBe(TestBed.inject(GetEventsUseCase));

  });

  it('should execute CRUD through injected use cases', async () => {

    const create = TestBed.inject(CreateEventUseCase);
    const getAll = TestBed.inject(GetEventsUseCase);
    const getById = TestBed.inject(GetEventByIdUseCase);
    const update = TestBed.inject(UpdateEventUseCase);
    const remove = TestBed.inject(DeleteEventUseCase);

    const event = {
      title: 'Team Meeting',
      description: null,
      startAt: new Date('2026-12-21T05:00:00.000Z'),
      endAt: new Date('2026-12-21T06:00:00.000Z')
    };

    const created = await create.execute(event);

    expect(await getAll.execute()).toHaveLength(1);

    expect(await getById.execute(created.id)).toEqual(created);

    await update.execute(created.id, {
      ...event,
      title: 'Updated Meeting'
    });

    const updated = await getById.execute(created.id);

    expect(updated?.title).toBe('Updated Meeting');

    await remove.execute(created.id);

    expect(await getAll.execute()).toEqual([]);

  });

});
