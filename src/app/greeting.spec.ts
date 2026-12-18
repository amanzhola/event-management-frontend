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

describe('Greeting with useFactory', () => {

  it('should call factory only once', () => {
    let creationCount = 0;

    TestBed.configureTestingModule({
      providers: [
        {
          provide: GREETING_SERVICE,
          useFactory: () => {
            creationCount++;
            return new Greeting();
          }
        }
      ]
    });

    const service1 = TestBed.inject(GREETING_SERVICE);
    const service2 = TestBed.inject(GREETING_SERVICE);

    expect(service1).toBe(service2);
    expect(creationCount).toBe(1);
  });

});
