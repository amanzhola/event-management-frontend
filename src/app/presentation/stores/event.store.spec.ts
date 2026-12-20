import { TestBed } from '@angular/core/testing';

import { EventStore } from './event.store';

import {
  EVENT_PROVIDERS
} from '../../core/di/event.providers';

import type {
  CreateEvent
} from '../../domain/models/event';

import { HttpErrorResponse } from '@angular/common/http';

import { vi } from 'vitest';

import {
  DeleteEventUseCase
} from '../../domain/use-cases/delete-event.use-case';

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

  afterEach(() => {

    vi.restoreAllMocks();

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

    it('should remove stale event when deletion returns HTTP 404', async () => {

    const store = TestBed.inject(EventStore);

    const deleteEventUseCase = TestBed.inject(
      DeleteEventUseCase
    );

    await store.createEvent(sampleEvent);

    const id = store.events()[0].id;

    expect(store.eventCount()).toBe(1);

    vi.spyOn(deleteEventUseCase, 'execute')
      .mockRejectedValueOnce(
        new HttpErrorResponse({
          status: 404,
          statusText: 'Not Found',
          error: {
            title: 'Event not found.',
            status: 404,
            detail: `Event with ID ${id} was not found.`
          }
        })
      );

    await store.deleteEvent(id);

    expect(store.events()).toEqual([]);
    expect(store.eventCount()).toBe(0);
    expect(store.filteredEventCount()).toBe(0);

    expect(store.error()).toBe(
      `Event with ID ${id} was not found.`
    );

    expect(store.loading()).toBe(false);

  });

    it('should preserve event when deletion returns HTTP 500', async () => {

    const store = TestBed.inject(EventStore);

    const deleteEventUseCase = TestBed.inject(
      DeleteEventUseCase
    );

    await store.createEvent(sampleEvent);

    const event = store.events()[0];

    expect(store.eventCount()).toBe(1);

    vi.spyOn(deleteEventUseCase, 'execute')
      .mockRejectedValueOnce(
        new HttpErrorResponse({
          status: 500,
          statusText: 'Internal Server Error'
        })
      );

    await store.deleteEvent(event.id);

    expect(store.events()).toEqual([event]);
    expect(store.eventCount()).toBe(1);
    expect(store.filteredEventCount()).toBe(1);

    expect(store.error()).toBe(
      'Server error. Please try again later.'
    );

    expect(store.loading()).toBe(false);

  });

});
