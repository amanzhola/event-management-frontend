import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GREETING_SERVICE } from './greeting.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly greetingService = inject(GREETING_SERVICE);

  protected readonly title = signal('hello-angular');

  protected readonly greeting = this.greetingService.getGreeting();
}
