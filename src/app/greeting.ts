import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Greeting {

  getGreeting(): string {
    return 'Hello Angular from Greeting Service!';
  }
  
}
