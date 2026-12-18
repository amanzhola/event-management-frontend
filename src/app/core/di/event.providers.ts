
import { inject } from '@angular/core';
import type { Provider } from '@angular/core';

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

export const EVENT_PROVIDERS: Provider[] = [

  {
    provide: EVENT_DATA_SOURCE,
    useFactory: () => new InMemoryEventDataSource()
  },

  {
    provide: EVENT_REPOSITORY,
    useFactory: () =>
      new EventRepositoryImpl(inject(EVENT_DATA_SOURCE))
  },

  {
    provide: GetEventsUseCase,
    useFactory: () =>
      new GetEventsUseCase(inject(EVENT_REPOSITORY))
  },

  {
    provide: GetEventByIdUseCase,
    useFactory: () =>
      new GetEventByIdUseCase(inject(EVENT_REPOSITORY))
  },

  {
    provide: CreateEventUseCase,
    useFactory: () =>
      new CreateEventUseCase(inject(EVENT_REPOSITORY))
  },

  {
    provide: UpdateEventUseCase,
    useFactory: () =>
      new UpdateEventUseCase(inject(EVENT_REPOSITORY))
  },

  {
    provide: DeleteEventUseCase,
    useFactory: () =>
      new DeleteEventUseCase(inject(EVENT_REPOSITORY))
  }

];
