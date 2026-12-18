
import type {
  Event,
  CreateEvent,
  UpdateEvent
} from '../models/event';

export interface EventRepository {

  getAll(): Promise<Event[]>;

  getById(id: number): Promise<Event | null>;

  create(event: CreateEvent): Promise<Event>;

  update(id: number, event: UpdateEvent): Promise<void>;

  delete(id: number): Promise<void>;

}
