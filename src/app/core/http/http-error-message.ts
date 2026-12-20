import {
  HttpErrorResponse
} from '@angular/common/http';

import type {
  ProblemDetails
} from './problem-details';

export function getErrorMessage(
  error: unknown
): string {

  if (error instanceof HttpErrorResponse) {

    if (error.status === 0) {
      return 'Unable to connect to the server.';
    }

    if (error.status >= 500) {
      return 'Server error. Please try again later.';
    }

    const body: unknown = error.error;

    if (body !== null && typeof body === 'object') {

      const problem = body as ProblemDetails;

      if (
        problem.errors &&
        typeof problem.errors === 'object'
      ) {

        const messages = Object.values(problem.errors)
          .flat()
          .filter(
            (message): message is string =>
              typeof message === 'string' &&
              message.trim().length > 0
          );

        if (messages.length > 0) {
          return messages.join(' ');
        }

      }

      if (
        typeof problem.detail === 'string' &&
        problem.detail.trim().length > 0
      ) {
        return problem.detail;
      }

      if (
        typeof problem.title === 'string' &&
        problem.title.trim().length > 0
      ) {
        return problem.title;
      }

    }

    switch (error.status) {

      case 400:
        return 'Invalid request.';

      case 401:
        return 'Authentication is required.';

      case 403:
        return 'Access denied.';

      case 404:
        return 'The requested resource was not found.';

      case 409:
        return 'The request conflicts with the current state.';

      default:
        return `HTTP error (${error.status}).`;

    }

  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return 'An unexpected error occurred.';

}

export function isHttpNotFound(
  error: unknown
): boolean {

  return error instanceof HttpErrorResponse &&
    error.status === 404;

}

