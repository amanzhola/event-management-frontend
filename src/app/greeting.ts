import { Injectable } from '@angular/core';

@Injectable()
export class Greeting {

  getGreeting(): string {
    return 'Hello Angular from Greeting Service!';
  }

}
