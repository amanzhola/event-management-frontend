import { TestBed } from '@angular/core/testing';
import { Greeting } from './greeting';
import { GreetingService, GREETING_SERVICE } from './greeting.service';

describe('Greeting', () => {
  let service: GreetingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
       providers: [
        {
          provide: GREETING_SERVICE,
          useClass: Greeting
        }
      ]
    });
    service = TestBed.inject(GREETING_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return greeting message', () => {
    expect(service.getGreeting()).toBe(
      'Hello Angular from Greeting Service!'
    );
  });

  it('should return the same service instance', () => {
    const anotherService = TestBed.inject(GREETING_SERVICE);

    expect(anotherService).toBe(service);
  });
});
