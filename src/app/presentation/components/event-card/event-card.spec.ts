import { TestBed } from '@angular/core/testing';

import { EventCard } from './event-card';

import type {
  Event
} from '../../../domain/models/event';

describe('EventCard', () => {

  const sampleEvent: Event = {
    id: 1,
    title: 'Team Meeting',
    description: null,
    startAt: new Date('2026-12-21T05:00:00.000Z'),
    endAt: new Date('2026-12-21T06:00:00.000Z')
  };

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [EventCard]
    }).compileComponents();

  });

  it('should render event title and id', async () => {

    const fixture = TestBed.createComponent(EventCard);

    fixture.componentRef.setInput(
      'event',
      sampleEvent
    );

    await fixture.whenStable();

    const element =
      fixture.nativeElement as HTMLElement;

    expect(
      element.querySelector('h3')?.textContent
    ).toContain('Team Meeting');

    expect(element.textContent)
      .toContain('ID: 1');

  });

  it('should emit event id when delete is clicked', async () => {

    const fixture = TestBed.createComponent(EventCard);

    fixture.componentRef.setInput(
      'event',
      sampleEvent
    );

    const listener = vi.fn();

    fixture.componentInstance.deleteRequested
      .subscribe(listener);

    await fixture.whenStable();

    const element =
      fixture.nativeElement as HTMLElement;

    element.querySelector('button')!.click();

    expect(listener).toHaveBeenCalledWith(1);

  });

  it('should disable delete button while loading', async () => {

    const fixture = TestBed.createComponent(EventCard);

    fixture.componentRef.setInput(
      'event',
      sampleEvent
    );

    fixture.componentRef.setInput(
      'loading',
      true
    );

    await fixture.whenStable();

    const element =
      fixture.nativeElement as HTMLElement;

    expect(
      element.querySelector('button')?.disabled
    ).toBe(true);

  });

});
