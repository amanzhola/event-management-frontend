
import type { CreateEvent } from '../models/event';

export function validateEvent(event: CreateEvent): void {

  if (event.title.trim().length === 0) {
    throw new Error('Event title must not be empty');
  }

  if (
    Number.isNaN(event.startAt.getTime()) ||
    Number.isNaN(event.endAt.getTime())
  ) {
    throw new Error('Event dates must be valid');
  }

  if (event.endAt.getTime() <= event.startAt.getTime()) {
    throw new Error('Event end time must be after start time');
  }

}
