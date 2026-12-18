
import type {
  EventDto,
  CreateEventDto,
  UpdateEventDto
} from '../dto/event.dto';

export interface EventDataSource {

  getAll(): Promise<EventDto[]>;

  getById(id: number): Promise<EventDto | null>;

  create(event: CreateEventDto): Promise<EventDto>;

  update(id: number, event: UpdateEventDto): Promise<void>;

  delete(id: number): Promise<void>;

}
