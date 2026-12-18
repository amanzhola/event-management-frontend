import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Greeting } from './greeting';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly greetingService = inject(Greeting);

  protected readonly title = signal('hello-angular');

  protected readonly greeting = this.greetingService.getGreeting();
}
