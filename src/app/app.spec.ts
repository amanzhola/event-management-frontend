import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { GreetingService, GREETING_SERVICE } from './greeting.service';

describe('App', () => {

  const greetingServiceStub: GreetingService = {
    getGreeting: () => 'Test greeting'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: GREETING_SERVICE,
          useValue: greetingServiceStub
        }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it('should render greeting', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Test greeting');
  });
});
