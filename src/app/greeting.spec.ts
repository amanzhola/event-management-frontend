import { TestBed } from '@angular/core/testing';
import { Greeting } from './greeting';
import { GreetingService, GREETING_SERVICE } from './greeting.service';
import { GREETING_FACTORY } from './greeting.factory';
import {
  Component,
  Injectable,
  OnDestroy,
  inject
} from '@angular/core';
import { By } from '@angular/platform-browser';

@Injectable()
class LifecycleGreeting extends Greeting implements OnDestroy {

  destroyed = false;

  ngOnDestroy(): void {
    this.destroyed = true;
  }

}

@Component({
  selector: 'app-greeting-child',
  template: ''
})
class GreetingChildComponent {

  readonly service = inject(GREETING_SERVICE);

}

@Component({
  selector: 'app-greeting-parent',
  imports: [GreetingChildComponent],
  template: '<app-greeting-child />',
  providers: [
    {
      provide: GREETING_SERVICE,
      useClass: LifecycleGreeting
    }
  ]
})
class GreetingParentComponent {

  readonly service = inject(GREETING_SERVICE);

}

@Component({
  selector: 'app-greeting-test',
  template: '',
  providers: [
    {
      provide: GREETING_SERVICE,
      useClass: Greeting
    }
  ]
})
class GreetingTestComponent {

  readonly service1 = inject(GREETING_SERVICE);
  readonly service2 = inject(GREETING_SERVICE);

}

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

describe('Greeting component scope', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [GreetingTestComponent]
    });
  });

  it('should share service within the same component', () => {
    const fixture = TestBed.createComponent(
      GreetingTestComponent
    );

    const component = fixture.componentInstance;

    expect(component.service1).toBe(component.service2);
  });

  it('should create separate services for different components', () => {
    const fixture1 = TestBed.createComponent(
      GreetingTestComponent
    );

    const fixture2 = TestBed.createComponent(
      GreetingTestComponent
    );

    expect(fixture1.componentInstance.service1)
      .not.toBe(fixture2.componentInstance.service1);
  });

});


describe('Greeting injector hierarchy and lifecycle', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        GreetingParentComponent,
        GreetingChildComponent
      ],
      providers: [
        {
          provide: GREETING_SERVICE,
          useClass: Greeting
        }
      ]
    });
  });

  it('should inherit service from parent component', () => {
    const fixture = TestBed.createComponent(
      GreetingParentComponent
    );

    fixture.detectChanges();

    const parent = fixture.componentInstance;

    const child = fixture.debugElement
      .query(By.directive(GreetingChildComponent))
      .componentInstance as GreetingChildComponent;

    expect(child.service).toBe(parent.service);
  });

  it('should prefer local service over global service', () => {
    const globalService = TestBed.inject(GREETING_SERVICE);

    const fixture = TestBed.createComponent(
      GreetingParentComponent
    );

    const localService = fixture.componentInstance.service;

    expect(localService).not.toBe(globalService);
    expect(localService).toBeInstanceOf(LifecycleGreeting);
  });

  it('should destroy local service with component', () => {
    const fixture = TestBed.createComponent(
      GreetingParentComponent
    );

    const service =
      fixture.componentInstance.service as LifecycleGreeting;

    expect(service.destroyed).toBe(false);

    fixture.destroy();

    expect(service.destroyed).toBe(true);
  });

});
