
import { InjectionToken } from '@angular/core';

import type {
  EventRepository
} from '../../domain/repositories/event.repository';

import type {
  EventDataSource
} from '../../data/data-sources/event.data-source';

export const EVENT_DATA_SOURCE =
  new InjectionToken<EventDataSource>('EventDataSource');

export const EVENT_REPOSITORY =
  new InjectionToken<EventRepository>('EventRepository');
