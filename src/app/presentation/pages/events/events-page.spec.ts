
import { TestBed } from '@angular/core/testing';

import { EventsPage } from './events-page';

import {
  EVENT_PROVIDERS
} from '../../../core/di/event.providers';

describe('EventsPage', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [EventsPage],
      providers: [
        ...EVENT_PROVIDERS
      ]
    }).compileComponents();

  });

  it('should create the EventsPage', () => {

    const fixture = TestBed.createComponent(EventsPage);

    expect(fixture.componentInstance).toBeTruthy();

  });

  it('should add and display an event', async () => {

    const fixture = TestBed.createComponent(EventsPage);

    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    const buttons = compiled.querySelectorAll('button');

    const addButton = Array.from(buttons).find(
      button => button.textContent?.includes('Add sample event')
    );

    expect(addButton).toBeDefined();

    addButton!.click();

    await fixture.whenStable();

    expect(
      compiled.querySelector('.stat-label')?.textContent?.trim()
    ).toBe('Total events:');

    expect(
      compiled.querySelector('.stat-value')?.textContent?.trim()
    ).toBe('1');

    expect(compiled.querySelector('article h3')?.textContent)
      .toContain('Team Meeting');

  });

  it('should filter events using search query', async () => {
   const fixture = TestBed.createComponent(EventsPage);

   await fixture.whenStable();

   const compiled = fixture.nativeElement as HTMLElement;

   const addButton = Array.from(
     compiled.querySelectorAll('button')
   ).find(
     button => button.textContent?.includes('Add sample event')
   )!;

   addButton.click();

   await fixture.whenStable();

   const input = compiled.querySelector(
     'input[type="search"]'
   ) as HTMLInputElement;

   input.value = 'unknown';
   input.dispatchEvent(new Event('input'));

   await new Promise<void>(
     resolve => setTimeout(resolve, 400)
   );

   await fixture.whenStable();

   expect(compiled.querySelectorAll('article').length)
     .toBe(0);

   expect(compiled.textContent)
     .toContain('No matching events.');

   input.value = 'TEAM';
   input.dispatchEvent(new Event('input'));

   await new Promise<void>(
     resolve => setTimeout(resolve, 400)
   );

   await fixture.whenStable();

   expect(compiled.querySelectorAll('article').length)
     .toBe(1);
   });

});

