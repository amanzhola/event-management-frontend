import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { EventsPage } from './events-page';

import {
  EVENT_PROVIDERS
} from '../../../core/di/event.providers';

describe('EventsPage', () => {

  let fixture: ComponentFixture<EventsPage>;
  let element: HTMLElement;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [EventsPage],

      providers: [
        ...EVENT_PROVIDERS
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(EventsPage);

    await fixture.whenStable();

    element = fixture.nativeElement as HTMLElement;
  });

  function setField(
    name: string,
    value: string
  ): void {

    const field = element.querySelector<
      HTMLInputElement | HTMLTextAreaElement
    >(`[formControlName="${name}"]`)!;

    field.value = value;

    field.dispatchEvent(
      new Event('input', { bubbles: true })
    );
  }

  function fillValidForm(
    title = 'Project Review'
  ): void {

    setField('title', title);

    setField(
      'description',
      'Discuss project progress'
    );

    setField(
      'startAt',
      '2026-12-21T10:00'
    );

    setField(
      'endAt',
      '2026-12-21T11:00'
    );
  }

  async function submitForm(): Promise<void> {

    await fixture.whenStable();

    const form = element.querySelector('form')!;

    form.dispatchEvent(
      new Event('submit', {
        bubbles: true,
        cancelable: true
      })
    );

    await fixture.whenStable();
  }

  it('should create the EventsPage', () => {

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should create an event from the form', async () => {

    fillValidForm();

    await submitForm();

    expect(
      element.querySelector('article h3')?.textContent
    ).toContain('Project Review');

    expect(element.textContent)
      .toContain('Discuss project progress');

    expect(
      element.querySelector('.stat-value')
        ?.textContent?.trim()
    ).toBe('1');
  });

  it('should reject an empty form', async () => {

    await submitForm();

    expect(
      element.querySelectorAll('article').length
    ).toBe(0);

    expect(element.textContent)
      .toContain('Event title is required.');
  });

  it('should reject a whitespace-only title', async () => {

    fillValidForm('   ');

    await submitForm();

    expect(
      element.querySelectorAll('article').length
    ).toBe(0);

    expect(element.textContent)
      .toContain('Event title is required.');
  });

  it('should reject an invalid date range', async () => {

    fillValidForm();

    setField(
      'endAt',
      '2026-12-21T09:00'
    );

    await submitForm();

    expect(
      element.querySelectorAll('article').length
    ).toBe(0);

    expect(element.textContent)
      .toContain(
        'Event end time must be after start time.'
      );
  });

  it('should reset the form after creation', async () => {

    fillValidForm();

    await submitForm();

    const title = element.querySelector<HTMLInputElement>(
      '[formControlName="title"]'
    )!;

    expect(title.value).toBe('');

    expect(
      element.querySelectorAll('article').length
    ).toBe(1);
  });

  it('should filter events using search query', async () => {

    fillValidForm();

    await submitForm();

    const search = element.querySelector<HTMLInputElement>(
      'input[type="search"]'
    )!;

    search.value = 'unknown';

    search.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    await new Promise<void>(
      resolve => setTimeout(resolve, 400)
    );

    await fixture.whenStable();

    expect(
      element.querySelectorAll('article').length
    ).toBe(0);

    expect(element.textContent)
      .toContain('No matching events.');

    search.value = 'PROJECT';

    search.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    await new Promise<void>(
      resolve => setTimeout(resolve, 400)
    );

    await fixture.whenStable();

    expect(
      element.querySelectorAll('article').length
    ).toBe(1);
  });
});
