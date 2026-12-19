import { TestBed } from '@angular/core/testing';

import { EventStore } from './event.store';

import {
  EVENT_PROVIDERS
} from '../../core/di/event.providers';

import type {
  CreateEvent
} from '../../domain/models/event';

describe('EventStore', () => {

  const sampleEvent: CreateEvent = {
    title: 'Team Meeting',
    description: null,
    startAt: new Date('2026-12-21T05:00:00.000Z'),
    endAt: new Date('2026-12-21T06:00:00.000Z')
  };

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [...EVENT_PROVIDERS]
    });

  });

  it('should have initial state', () => {

    const store = TestBed.inject(EventStore);

    expect(store.events()).toEqual([]);
    expect(store.eventCount()).toBe(0);
    expect(store.filteredEventCount()).toBe(0);
    expect(store.loading()).toBe(false);
    expect(store.error()).toBeNull();
    expect(store.searchQuery()).toBe('');

  });

  it('should provide the same store instance', () => {

    const first = TestBed.inject(EventStore);
    const second = TestBed.inject(EventStore);

    expect(first).toBe(second);

  });

  it('should create an event and update state', async () => {

    const store = TestBed.inject(EventStore);

    await store.createEvent(sampleEvent);

    expect(store.eventCount()).toBe(1);

    expect(store.events()[0].title)
      .toBe('Team Meeting');

    expect(store.loading()).toBe(false);
    expect(store.error()).toBeNull();

  });

  it('should load events from repository', async () => {

    const store = TestBed.inject(EventStore);

    await store.createEvent(sampleEvent);

    await store.loadEvents();

    expect(store.eventCount()).toBe(1);

    expect(store.events()[0].title)
      .toBe('Team Meeting');

  });

  it('should delete an event and update state', async () => {

    const store = TestBed.inject(EventStore);

    await store.createEvent(sampleEvent);

    const id = store.events()[0].id;

    await store.deleteEvent(id);

    expect(store.events()).toEqual([]);
    expect(store.eventCount()).toBe(0);

  });

  it('should handle validation errors', async () => {

    const store = TestBed.inject(EventStore);

    await store.createEvent({
      ...sampleEvent,
      title: ''
    });

    expect(store.eventCount()).toBe(0);

    expect(store.error())
      .toBe('Event title must not be empty');

    expect(store.loading()).toBe(false);

  });

});
