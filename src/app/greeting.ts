import { Injectable } from '@angular/core';
import { GreetingService } from './greeting.service';

@Injectable()
export class Greeting implements GreetingService {

  getGreeting(): string {
    return 'Hello Angular from Greeting Service!';
  }
  
}
