import {
  HttpErrorResponse
} from '@angular/common/http';

import {
  describe,
  it,
  expect
} from 'vitest';

import {
  getErrorMessage,
  isHttpNotFound
} from './http-error-message';

describe('getErrorMessage', () => {

  it('should handle network errors', () => {

    const error = new HttpErrorResponse({
      status: 0,
      statusText: 'Unknown Error'
    });

    expect(getErrorMessage(error)).toBe(
      'Unable to connect to the server.'
    );

  });

  it('should hide internal server details', () => {

    const error = new HttpErrorResponse({
      status: 500,
      error: {
        detail: 'Internal database exception'
      }
    });

    expect(getErrorMessage(error)).toBe(
      'Server error. Please try again later.'
    );

  });

  it('should extract validation messages', () => {

    const error = new HttpErrorResponse({
      status: 400,
      error: {
        title: 'Event validation failed.',
        errors: {
          title: ['Title is required.'],
          event: ['Invalid date range.']
        }
      }
    });

    expect(getErrorMessage(error)).toBe(
      'Title is required. Invalid date range.'
    );

  });

  it('should extract problem detail', () => {

    const error = new HttpErrorResponse({
      status: 404,
      error: {
        title: 'Event not found.',
        detail: 'Event with ID 1 was not found.'
      }
    });

    expect(getErrorMessage(error)).toBe(
      'Event with ID 1 was not found.'
    );

  });

  it('should extract problem title', () => {

    const error = new HttpErrorResponse({
      status: 400,
      error: {
        title: 'Event validation failed.'
      }
    });

    expect(getErrorMessage(error)).toBe(
      'Event validation failed.'
    );

  });

  it('should ignore empty validation messages', () => {

    const error = new HttpErrorResponse({
      status: 400,
      error: {
        errors: {
          event: ['', '   ']
        },
        detail: 'Invalid event.'
      }
    });

    expect(getErrorMessage(error)).toBe(
      'Invalid event.'
    );

  });

  it.each([
    [400, 'Invalid request.'],
    [401, 'Authentication is required.'],
    [403, 'Access denied.'],
    [404, 'The requested resource was not found.'],
    [409, 'The request conflicts with the current state.'],
    [418, 'HTTP error (418).'],
    [502, 'Server error. Please try again later.'],
    [503, 'Server error. Please try again later.'],
    [504, 'Server error. Please try again later.']
  ])(
    'should handle HTTP status %i',
    (status, message) => {

      const error = new HttpErrorResponse({
        status: Number(status)
      });

      expect(getErrorMessage(error)).toBe(
        message
      );

    }
  );

  it('should handle non-JSON HTTP errors', () => {

    const error = new HttpErrorResponse({
      status: 404,
      error: '<html>Not Found</html>'
    });

    expect(getErrorMessage(error)).toBe(
      'The requested resource was not found.'
    );

  });

  it('should handle standard Error objects', () => {

    const error = new Error(
      'Event title must not be empty'
    );

    expect(getErrorMessage(error)).toBe(
      'Event title must not be empty'
    );

  });

  it('should handle string errors', () => {

    expect(
      getErrorMessage('Custom error')
    ).toBe('Custom error');

  });

  it('should handle unknown errors', () => {

    expect(
      getErrorMessage(null)
    ).toBe('An unexpected error occurred.');

  });

});

describe('isHttpNotFound', () => {

  it('should return true for HTTP 404', () => {

    const error = new HttpErrorResponse({
      status: 404
    });

    expect(isHttpNotFound(error)).toBe(true);

  });

  it.each([0, 400, 401, 403, 409, 500, 503])(
    'should return false for HTTP status %i',
    (status) => {

      const error = new HttpErrorResponse({
        status
      });

      expect(isHttpNotFound(error)).toBe(false);

    }
  );

  it('should return false for standard errors', () => {

    expect(
      isHttpNotFound(new Error('Not found'))
    ).toBe(false);

  });

});
