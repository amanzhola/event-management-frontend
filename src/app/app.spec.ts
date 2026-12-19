import { TestBed } from '@angular/core/testing';

import {
  Router,
  provideRouter
} from '@angular/router';

import { App } from './app';

import { routes } from './app.routes';

import {
  GREETING_SERVICE,
  GreetingService
} from './greeting.service';

import {
  EVENT_PROVIDERS
} from './core/di/event.providers';

describe('App', () => {

  const greetingServiceStub: GreetingService = {
    getGreeting: () => 'Test greeting'
  };

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [App],

      providers: [
        provideRouter(routes),

        {
          provide: GREETING_SERVICE,
          useValue: greetingServiceStub
        },

        ...EVENT_PROVIDERS
      ]

    }).compileComponents();

  });

  it('should render greeting', async () => {

    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    const element =
      fixture.nativeElement as HTMLElement;

    expect(
      element.querySelector('h1')?.textContent
    ).toContain('Test greeting');

  });

  it('should redirect root to events', async () => {

    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    const router = TestBed.inject(Router);

    await router.navigateByUrl('/');

    await fixture.whenStable();

    expect(router.url).toBe('/events');

    expect(
      fixture.nativeElement.querySelector(
        'app-events-page'
      )
    ).not.toBeNull();

  });

  it('should navigate to about page', async () => {

    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    const router = TestBed.inject(Router);

    await router.navigateByUrl('/about');

    await fixture.whenStable();

    expect(router.url).toBe('/about');

    expect(
      fixture.nativeElement.querySelector(
        'app-about-page'
      )
    ).not.toBeNull();

  });

  it('should render not found page', async () => {

    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    const router = TestBed.inject(Router);

    await router.navigateByUrl('/unknown');

    await fixture.whenStable();

    expect(
      fixture.nativeElement.querySelector(
        'app-not-found-page'
      )
    ).not.toBeNull();

  });

});
