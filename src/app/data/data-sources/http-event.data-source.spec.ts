import { TestBed } from '@angular/core/testing';

import {
  provideHttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach
} from 'vitest';

import {
  HttpEventDataSource
} from './http-event.data-source';

import type {
  EventDto,
  CreateEventDto,
  UpdateEventDto
} from '../dto/event.dto';

describe('HttpEventDataSource', () => {

  let dataSource: HttpEventDataSource;

  let httpTesting: HttpTestingController;

  const baseUrl = '/api/events';

  const event: EventDto = {

    id: 1,

    title: 'Project Review',

    description: 'Discuss project progress',

    startAt: '2026-12-21T05:00:00Z',

    endAt: '2026-12-21T06:00:00Z'

  };

  const createEvent: CreateEventDto = {

    title: event.title,

    description: event.description,

    startAt: event.startAt,

    endAt: event.endAt

  };

  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [

        provideHttpClient(),

        provideHttpClientTesting(),

        HttpEventDataSource

      ]

    });

    dataSource = TestBed.inject(
      HttpEventDataSource
    );

    httpTesting = TestBed.inject(
      HttpTestingController
    );

  });

  afterEach(() => {

    httpTesting.verify();

  });

  it('should get all events', async () => {

    const result = dataSource.getAll();

    const request = httpTesting.expectOne(baseUrl);

    expect(request.request.method).toBe('GET');

    request.flush([event]);

    expect(await result).toEqual([event]);

  });

  it('should get an empty event list', async () => {

    const result = dataSource.getAll();

    const request = httpTesting.expectOne(baseUrl);

    expect(request.request.method).toBe('GET');

    request.flush([]);

    expect(await result).toEqual([]);

  });

  it('should get an event by id', async () => {

    const result = dataSource.getById(1);

    const request = httpTesting.expectOne(
      `${baseUrl}/1`
    );

    expect(request.request.method).toBe('GET');

    request.flush(event);

    expect(await result).toEqual(event);

  });

  it('should return null when event is not found', async () => {

    const result = dataSource.getById(999);

    const request = httpTesting.expectOne(
      `${baseUrl}/999`
    );

    expect(request.request.method).toBe('GET');

    request.flush(
      {
        title: 'Event not found.',
        status: 404
      },
      {
        status: 404,
        statusText: 'Not Found'
      }
    );

    expect(await result).toBeNull();

  });

  it('should propagate other getById errors', async () => {

    const result = dataSource.getById(1);

    const request = httpTesting.expectOne(
      `${baseUrl}/1`
    );

    request.flush(
      {
        title: 'Internal server error.',
        status: 500
      },
      {
        status: 500,
        statusText: 'Internal Server Error'
      }
    );

    await expect(result).rejects.toMatchObject({
      status: 500
    });

  });

  it('should create an event', async () => {

    const result = dataSource.create(createEvent);

    const request = httpTesting.expectOne(baseUrl);

    expect(request.request.method).toBe('POST');

    expect(request.request.body).toEqual(
      createEvent
    );

    request.flush(event, {

      status: 201,

      statusText: 'Created'

    });

    expect(await result).toEqual(event);

  });

  it('should update an event', async () => {

    const updateEvent: UpdateEventDto = {

      ...createEvent,

      title: 'Updated Project Review'

    };

    const result = dataSource.update(
      1,
      updateEvent
    );

    const request = httpTesting.expectOne(
      `${baseUrl}/1`
    );

    expect(request.request.method).toBe('PUT');

    expect(request.request.body).toEqual(
      updateEvent
    );

    request.flush({

      id: 1,

      ...updateEvent

    });

    expect(await result).toBeUndefined();

  });

  it('should delete an event', async () => {

    const result = dataSource.delete(1);

    const request = httpTesting.expectOne(
      `${baseUrl}/1`
    );

    expect(request.request.method).toBe('DELETE');

    request.flush(null, {

      status: 204,

      statusText: 'No Content'

    });

    expect(await result).toBeUndefined();

  });

  it('should propagate delete not found errors', async () => {

    const result = dataSource.delete(999);

    const request = httpTesting.expectOne(
      `${baseUrl}/999`
    );

    request.flush(
      {
        title: 'Event not found.',
        status: 404,
        detail: 'Event with ID 999 was not found.'
      },
      {
        status: 404,
        statusText: 'Not Found'
      }
    );

    await expect(result).rejects.toMatchObject({

      status: 404,

      error: {
        detail: 'Event with ID 999 was not found.'
      }

    });

  });

  it('should propagate validation errors', async () => {

    const result = dataSource.create({

      ...createEvent,

      title: ''

    });

    const request = httpTesting.expectOne(baseUrl);

    request.flush(
      {
        title: 'Event validation failed.',
        status: 400,
        errors: {
          event: ['Title is required.']
        }
      },
      {
        status: 400,
        statusText: 'Bad Request'
      }
    );

    await expect(result).rejects.toMatchObject({

      status: 400,

      error: {
        errors: {
          event: ['Title is required.']
        }
      }

    });

  });

  it('should propagate network errors', async () => {

    const result = dataSource.getAll();

    const request = httpTesting.expectOne(baseUrl);

    request.error(
      new ProgressEvent('error')
    );

    await expect(result).rejects.toBeInstanceOf(
      HttpErrorResponse
    );

    await expect(result).rejects.toMatchObject({
      status: 0
    });

  });

});
