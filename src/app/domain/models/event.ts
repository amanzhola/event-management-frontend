
export interface Event {

  readonly id: number;
  readonly title: string;
  readonly description: string | null;
  readonly startAt: Date;
  readonly endAt: Date;

}
export type CreateEvent = Omit<Event, 'id'>;

export type UpdateEvent = Omit<Event, 'id'>;
