import { TestBed } from '@angular/core/testing';
import { Greeting } from './greeting';
import { GreetingService, GREETING_SERVICE } from './greeting.service';
import { GREETING_FACTORY } from './greeting.factory';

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

describe('Greeting factory function', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: GREETING_FACTORY,
          useValue: () => new Greeting()
        }
      ]
    });
  });

  it('should return the same factory function', () => {
    const factory1 = TestBed.inject(GREETING_FACTORY);
    const factory2 = TestBed.inject(GREETING_FACTORY);

    expect(factory1).toBe(factory2);
  });

  it('should create a new service instance on each call', () => {
    const factory = TestBed.inject(GREETING_FACTORY);

    const service1 = factory();
    const service2 = factory();

    expect(service1).not.toBe(service2);
  });

});
