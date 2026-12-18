import { InjectionToken } from '@angular/core';

export interface GreetingService {
  getGreeting(): string;
}

export const GREETING_SERVICE =
  new InjectionToken<GreetingService>('GreetingService');
