import { InjectionToken } from '@angular/core';
import { GreetingService } from './greeting.service';

export type GreetingFactory = () => GreetingService;

export const GREETING_FACTORY =
  new InjectionToken<GreetingFactory>('GreetingFactory');
