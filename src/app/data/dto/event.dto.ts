
export interface EventDto {

  readonly id: number;
  readonly title: string;
  readonly description: string | null;
  readonly startAt: string;
  readonly endAt: string;

}

export type CreateEventDto = Omit<EventDto, 'id'>;

export type UpdateEventDto = Omit<EventDto, 'id'>;
